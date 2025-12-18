import { Router } from "express";
import {
  insertDeity,
  updateCharacter,
  deleteMyth,
  selectThemes,
  projectCreatures,
  joinMythsCharacters,
  groupByMyths,
  havingCultures,
  nestedAgg,
  divisionQuery
} from "../controllers/queriesController.js";

const router = Router();

router.post("/insert", insertDeity);
router.put("/update", updateCharacter);
router.delete("/delete", deleteMyth);
router.get("/selection", selectThemes);
router.get("/projection", projectCreatures);
router.post("/selection", selectThemes);
router.get("/join", joinMythsCharacters);
router.get("/groupby", groupByMyths);
router.get("/having", havingCultures);
router.get("/nestedagg", nestedAgg);
router.get("/division", divisionQuery);

export default router;
