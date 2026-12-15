/* =================================
   ATLAS AI - BRAIN CORE v1.0
   Memory + Tasks + Self Analysis
================================= */
const ATLAS = {
    version: "1.0",
    name: "ATLAS",
    memory: {
        conversations: [],
        knowledge: [],
        tasks: []
    },
    settings: {
        autonomousMode: false,
        requireApproval: true,
        maxTasksPerSession: 5
    },
    // Beszélgetések tárolása
    remember(role, message) {
        const entry = {
            role,
            message,
            timestamp: new Date().toISOString()
        };
        this.memory.conversations.push(entry);
        this.save();
    },
    // Információk eltárolása
    learn(topic, information) {
        this.memory.knowledge.push({
            topic,
            information,
            timestamp: new Date().toISOString()
        });
        this.save();
    },
    // Új feladat létrehozása
    createTask(title, description) {
        const task = {
            id: Date.now(),
            title,
            description,
            status: "pending",
            createdAt: new Date().toISOString()
        };
        this.memory.tasks.push(task);
        this.save();
        return task;
    },
    // Feladatok lekérdezése
    getTasks() {
        return this.memory.tasks;
    },
    // Saját működés ellenőrzése
    analyze() {
        return {
            conversations: this.memory.conversations.length,
            knowledge: this.memory.knowledge.length,
            tasks: this.memory.tasks.length,
            version: this.version
        };
    },
    // Memória mentése
    save() {
        try {
            localStorage.setItem(
                "ATLAS_BRAIN_MEMORY",
                JSON.stringify(this.memory)
            );
        } catch (error) {
            console.error("ATLAS memory error:", error);
        }
    },
    // Memória betöltése
    load() {
        try {
            const saved = localStorage.getItem(
                "ATLAS_BRAIN_MEMORY"
            );
            if (saved) {
                const data = JSON.parse(saved);
                this.memory = {
                    conversations: Array.isArray(data.conversations)
                        ? data.conversations : [],
                    knowledge: Array.isArray(data.knowledge)
                        ? data.knowledge : [],
                    tasks: Array.isArray(data.tasks)
                        ? data.tasks : []
                };
            }
        } catch (error) {
            console.error("ATLAS load error:", error);
        }
    }
};
ATLAS.load();
window.ATLAS = ATLAS;
