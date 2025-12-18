import { execute } from "../db/connection.js";
import oracledb from "oracledb";

export async function insertDeity(req, res) {
  try {
    const { characterName, cultureName, locationName, epithet, rank } =
      req.body;

    if (!characterName || !cultureName || !locationName || !rank) {
      return res.status(400).json({
        error:
          "characterName, cultureName, locationName, and rank are required",
      });
    }

    // Check culture exists
    const cultureCheck = `
      SELECT cultureName
      FROM Culture2
      WHERE cultureName = :cultureName
    `;
    const cultureResult = await execute(
      cultureCheck,
      { cultureName },
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    if (!cultureResult.rows || cultureResult.rows.length === 0) {
      return res.status(400).json({ error: "Culture does not exist" });
    }

    // Check rank exists
    const rankCheck = `
      SELECT rank
      FROM DeityBelongsTo1
      WHERE rank = :rank
    `;
    const rankResult = await execute(
      rankCheck,
      { rank },
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    if (!rankResult.rows || rankResult.rows.length === 0) {
      return res.status(400).json({ error: "Rank does not exist" });
    }

    // Insert into CharacterResidesIn
    const insertCharacter = `
      INSERT INTO CharacterResidesIn (characterName, cultureName, locationName, epithet)
      VALUES (:characterName, :cultureName, :locationName, :epithet)
    `;
    await execute(
      insertCharacter,
      { characterName, cultureName, locationName, epithet },
      { autoCommit: true }
    );

    // Insert into DeityBelongsTo2
    const insertDeity = `
      INSERT INTO DeityBelongsTo2 (characterName, cultureName, rank)
      VALUES (:characterName, :cultureName, :rank)
    `;
    await execute(
      insertDeity,
      { characterName, cultureName, rank },
      { autoCommit: true }
    );

    return res.status(201).json({
      success: true,
      message:
        "Deity inserted successfully (CharacterResidesIn + DeityBelongsTo2)",
    });
  } catch (err) {
    console.error("Insert deity error:", err);

    // optional: unique constraint / PK violation handling
    if (err.errorNum === 1) {
      return res.status(409).json({
        error: "A deity with that (cultureName, characterName) already exists",
      });
    }

    return res.status(500).json({ error: "Failed to insert deity" });
  }
}

export async function updateCharacter(req, res) {
  try {
    const { cultureName, characterName, locationName, epithet } = req.body;

    if (!cultureName || !characterName) {
      return res.status(400).json({
        error: "cultureName and characterName are required",
      });
    }

    const sql = `
      UPDATE CharacterResidesIn
      SET locationName = :locationName,
          epithet      = :epithet
      WHERE cultureName   = :cultureName
        AND characterName = :characterName
    `;

    const result = await execute(
      sql,
      { cultureName, characterName, locationName, epithet },
      { autoCommit: true }
    );

    if (!result.rowsAffected || result.rowsAffected === 0) {
      return res.status(404).json({
        error:
          "No character found with that (cultureName, characterName) in CharacterResidesIn",
      });
    }

    return res.json({
      success: true,
      message: "Character updated successfully",
    });
  } catch (err) {
    console.error("Update character error:", err);
    return res.status(500).json({ error: "Failed to update character" });
  }
}

export async function deleteMyth(req, res) {
  try {
    const { mythName, cultureName } = req.body;

    if (!mythName || !cultureName) {
      return res.status(400).json({
        error: "mythName and cultureName are required",
      });
    }

    const sql = `
      DELETE FROM MythOriginates
      WHERE mythName = :mythName
        AND cultureName = :cultureName
    `;

    const result = await execute(
      sql,
      { mythName, cultureName },
      { autoCommit: true }
    );

    if (result.rowsAffected === 0) {
      return res.status(404).json({
        error: "Myth not found",
      });
    }

    return res.json({
      success: true,
      message: `Myth '${mythName}' deleted (cascade applied to related tables)`,
    });
  } catch (err) {
    console.error("Delete myth error:", err);
    return res.status(500).json({ error: "Failed to delete myth" });
  }
}

export async function selectThemes(req, res) {
  try {
    // Safely handle missing body
    const body = req.body || {};
    const filters = Array.isArray(body.filters) ? body.filters : [];

    let sql = `
      SELECT themeName, cultureName, category
      FROM Theme
    `;

    const binds = {};
    if (filters.length > 0) {
      const clauses = filters.map((f, i) => {
        const key = `v${i}`;
        binds[key] = f.value;
        // f.join is optional ("AND"/"OR"), last one can omit it
        const joinWord = f.join ? ` ${f.join}` : "";
        return `${f.column} ${f.op} :${key}${joinWord}`;
      });

      sql += " WHERE " + clauses.join(" ");
    }

    const result = await execute(sql, binds, {
      outFormat: oracledb.OUT_FORMAT_OBJECT,
    });

    return res.json(result.rows || []);
  } catch (err) {
    console.error("Selection error:", err);
    return res.status(500).json({ error: "Failed to select themes" });
  }
}

export async function projectCreatures(req, res) {
  try {
    const sql = `
      SELECT characterName, type
      FROM Creature
    `;

    const result = await execute(
      sql,
      {},
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    return res.json(result.rows || []);
  } catch (err) {
    console.error("Project creatures error:", err);
    return res.status(500).json({ error: "Failed to project creatures" });
  }
}

export async function joinMythsCharacters(req, res) {
  try {
    const { cultureName, characterName } = req.query;

    if (!cultureName && !characterName) {
      return res.status(400).json({
        error: "You must provide cultureName or characterName",
      });
    }

    let sql = `
      SELECT
        m.mythName,
        m.cultureName,
        m.transmissionMethod,
        f.characterName,
        cr.locationName,
        cr.epithet
      FROM MythOriginates m
      JOIN Features f
        ON m.mythName    = f.mythName
       AND m.cultureName = f.cultureName
      JOIN CharacterResidesIn cr
        ON cr.characterName = f.characterName
       AND cr.cultureName   = f.cultureName
    `;

    const binds = {};
    const cond = [];

    if (cultureName) {
      cond.push("m.cultureName = :cultureName");
      binds.cultureName = cultureName;
    }
    if (characterName) {
      cond.push("f.characterName = :characterName");
      binds.characterName = characterName;
    }

    sql += " WHERE " + cond.join(" AND ");

    const result = await execute(sql, binds, {
      outFormat: oracledb.OUT_FORMAT_OBJECT,
    });

    return res.json(result.rows);
  } catch (err) {
    console.error("Join query error:", err);
    return res.status(500).json({ error: "Failed to run join query" });
  }
}

export async function groupByMyths(req, res) {
  try {
    const sql = `
      SELECT cultureName,
             COUNT(*) AS mythCount
      FROM MythOriginates
      GROUP BY cultureName
      ORDER BY mythCount DESC
    `;

    const result = await execute(
      sql,
      {},
      {
        outFormat: oracledb.OUT_FORMAT_OBJECT,
      }
    );

    return res.json(result.rows || []);
  } catch (err) {
    console.error("GroupBy myths error:", err);
    return res.status(500).json({ error: "Failed to group myths" });
  }
}

export async function havingCultures(req, res) {
  try {
    const { minMyths } = req.query;
    const threshold = Number(minMyths) || 1;

    const sql = `
      SELECT cultureName,
             COUNT(*) AS mythCount
      FROM MythOriginates
      GROUP BY cultureName
      HAVING COUNT(*) >= :threshold
      ORDER BY mythCount DESC
    `;

    const result = await execute(
      sql,
      { threshold },
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    return res.json(result.rows || []);
  } catch (err) {
    console.error("Having cultures error:", err);
    return res.status(500).json({ error: "Failed to run HAVING query" });
  }
}

export async function nestedAgg(req, res) {
  try {
    const sql = `
      SELECT cultureName,
             COUNT(*) AS mythCount
      FROM MythOriginates
      GROUP BY cultureName
      HAVING COUNT(*) >
             (
               SELECT AVG(mythsPerCulture)
               FROM (
                 SELECT COUNT(*) AS mythsPerCulture
                 FROM MythOriginates
                 GROUP BY cultureName
               )
             )
      ORDER BY mythCount DESC
    `;

    const result = await execute(
      sql,
      {},
      {
        outFormat: oracledb.OUT_FORMAT_OBJECT,
      }
    );

    return res.json(result.rows || []);
  } catch (err) {
    console.error("NestedAgg error:", err);
    return res
      .status(500)
      .json({ error: "Failed to run nested aggregation query" });
  }
}

export async function divisionQuery(req, res) {
  try {
    const sql = `
      SELECT c.cultureName
      FROM Culture2 c
      WHERE NOT EXISTS (
        SELECT t.themeName
        FROM Theme t
        WHERE t.cultureName = c.cultureName
          AND NOT EXISTS (
            SELECT 1
            FROM Conveys cv
            WHERE cv.cultureName = c.cultureName
              AND cv.themeName   = t.themeName
          )
      )
      ORDER BY c.cultureName
    `;

    const result = await execute(
      sql,
      {},
      {
        outFormat: oracledb.OUT_FORMAT_OBJECT,
      }
    );

    return res.json(result.rows || []);
  } catch (err) {
    console.error("Division query error:", err);
    return res.status(500).json({ error: "Failed to run division query" });
  }
}
