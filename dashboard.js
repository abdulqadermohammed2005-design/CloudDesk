import { supabase } from "./supabase.js";

// عناصر الصفحة
const userEmail = document.getElementById("userEmail");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

const addTaskBtn = document.getElementById("addTaskBtn");
const logoutBtn = document.getElementById("logoutBtn");

let currentUser;

// التأكد من تسجيل الدخول
async function checkUser() {
    const { data, error } = await supabase.auth.getSession();

    if (error || !data.session) {
        window.location.href = "index.html";
        return;
    }

    currentUser = data.session.user;
    userEmail.textContent = currentUser.email;

    loadTasks();
}

// جلب المهام من قاعدة البيانات
async function loadTasks() {
    const { data, error } = await supabase
        .from("tasks")
        .select("*")
        .eq("user_id", currentUser.id)
        .order("created_at", { ascending: false });

    if (error) {
        taskList.textContent = error.message;
        return;
    }

    // تحديث الإحصائيات
    totalTasks.textContent = data.length;

    pendingTasks.textContent =
        data.filter(task => task.status === "pending").length;

    completedTasks.textContent =
        data.filter(task => task.status === "completed").length;

    // عرض المهام
    taskList.replaceChildren();

    if (data.length === 0) {
        taskList.textContent = "No tasks yet.";
        return;
    }

    data.forEach(task => {
        const item = document.createElement("div");
        item.style.padding = "15px";
        item.style.borderBottom = "1px solid #eee";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description || "";

        const status = document.createElement("p");
        status.textContent = "Status: " + task.status;

        const completeBtn = document.createElement("button");
        completeBtn.textContent = "Complete";
        completeBtn.style.marginRight = "10px";
        completeBtn.style.backgroundColor = "#16a34a";
        completeBtn.style.color = "white";
        completeBtn.style.border = "none";
        completeBtn.style.padding = "8px 14px";
        completeBtn.style.borderRadius = "6px";
        completeBtn.style.cursor = "pointer";

        completeBtn.addEventListener("click", () => {
            updateTask(task.id);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.style.backgroundColor = "#dc2626";
        deleteBtn.style.color = "white";
        deleteBtn.style.border = "none";
        deleteBtn.style.padding = "8px 14px";
        deleteBtn.style.borderRadius = "6px";
        deleteBtn.style.cursor = "pointer";

        deleteBtn.addEventListener("click", () => {
            deleteTask(task.id);
        });

        item.append(title, description, status);

        if (task.status !== "completed") {
            item.appendChild(completeBtn);
        }

        item.appendChild(deleteBtn);
        taskList.appendChild(item);
    });
}

// إضافة مهمة جديدة
addTaskBtn.addEventListener("click", async () => {
    const title = prompt("Enter task title:");

    if (!title || !title.trim()) return;

    const description = prompt("Enter task description (optional):");

    const { error } = await supabase
        .from("tasks")
        .insert({
            user_id: currentUser.id,
            title: title.trim(),
            description: description || "",
            status: "pending"
        });

    if (error) {
        alert(error.message);
        return;
    }

    loadTasks();
});

// تحديث حالة المهمة
async function updateTask(taskId) {
    const { error } = await supabase
        .from("tasks")
        .update({ status: "completed" })
        .eq("id", taskId);

    if (error) {
        alert(error.message);
        return;
    }

    loadTasks();
}

// حذف المهمة
async function deleteTask(taskId) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    const { error } = await supabase
        .from("tasks")
        .delete()
        .eq("id", taskId);

    if (error) {
        alert(error.message);
        return;
    }

    loadTasks();
}

// تسجيل الخروج
logoutBtn.addEventListener("click", async () => {
    await supabase.auth.signOut();
    window.location.href = "index.html";
});

// تشغيل الصفحة
checkUser();