import express from "express"
const router = express.Router()

let missions = [
  {
    id: 1,
    name: "Operation Night Hawk",
    type: "Reconnaissance",
    status: "active",
    priority: 5,
    location: "Sector 7G",
    startDate: "2025-08-01T09:00:00.000Z",
    commander: "Col. Shakthi"
  },
  {
    id: 2,
    name: "Desert Storm Training",
    type: "Training",
    status: "completed",
    priority: 3,
    location: "Desert Base Alpha",
    startDate: "2025-07-20T10:00:00.000Z",
    commander: "Maj. Jacab"
  }
];

// CREATE a Missions
router.post("/", (req, res)=> {
    const newMissions = { id: missions.length + 1, ...req.body } 
    missions.push(newMissions)
    res.status(201).json(newMissions)
})

// Get all missions (with filters, sorting, pagination)

router.get("/", (req, res) => {
    let results = missions
    const { type, status, sort, page=1, limit=5 } = req.query

    // Filtering
    if(type){results = results.filter(m => m.type.toLowerCase() === type.toLowerCase())}
    if(status){results = results.filter(m => m.status.toLowerCase() === status.toLowerCase())}

    // Sorting
    if(sort){
        results.sort((a, b) => a[sort] < b[sort] ? -1 : a[sort] > b[sort] ? 1 : 0)
    }

    //Pagination
    const start = (page - 1) * limit
    const end = start + Number(limit)
    const paginated = results.slice(start, end)

    res.json({
        total: results.length,
        page: Number(page),
        limit: Number(limit),
        data: paginated

    })


})

// 🔹 Get a single mission
router.get("/:id", (req, res) => {
    const mission = missions.find(m => m.id === Number(req.params.id))
    if(!mission) return res.status(404).json({ message: "Mission not found" });
    res.json(mission)
})



// update
router.patch("/:id", (req, res) => {
    const mission = missions.find(m => m.id === Number(req.params.id))
    if(!mission) return res.status(404).json({ message: "Mission not found" });

    Object.assign(mission, req.body)
    res.json

})

//DELETE a missions
router.delete("/:id", (req, res) => {
    missions = missions.filter(m => m.id !== Number(req.params.id))
    res.json({ message: "Mission deleted" });
})

export default router;
