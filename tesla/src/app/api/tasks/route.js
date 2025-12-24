import { NextResponse } from "next/server";
import { getTasks, createTask } from "@/lib/taskStorage";

// GET /api/tasks - Fetch all tasks
export async function GET() {
  try {
    const tasks = getTasks();
    return NextResponse.json(tasks, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch tasks" },
      { status: 500 }
    );
  }
}

// POST /api/tasks - Create a new task
export async function POST(request) {
  try {
    const body = await request.json();

    // Validation
    if (!body.title || body.title.trim() === "") {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const newTask = createTask({
      title: body.title.trim(),
      description: body.description?.trim() || "",
      status: body.status || "todo",
    });

    return NextResponse.json(newTask, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create task" },
      { status: 500 }
    );
  }
}
