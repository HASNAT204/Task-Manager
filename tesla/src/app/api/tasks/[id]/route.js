import { NextResponse } from "next/server";
import { getTaskById, updateTask, deleteTask } from "@/lib/taskStorage";

// PUT /api/tasks/:id - Update a task
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();

    // Validation
    if (body.title !== undefined && body.title.trim() === "") {
      return NextResponse.json(
        { error: "Title cannot be empty" },
        { status: 400 }
      );
    }

    const updates = {};
    if (body.title !== undefined) updates.title = body.title.trim();
    if (body.description !== undefined)
      updates.description = body.description.trim();
    if (body.status !== undefined) updates.status = body.status;

    const updatedTask = updateTask(id, updates);

    if (!updatedTask) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    return NextResponse.json(updatedTask, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update task" },
      { status: 500 }
    );
  }
}

// DELETE /api/tasks/:id - Delete a task
export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    const success = deleteTask(id);

    if (!success) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "Task deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete task" },
      { status: 500 }
    );
  }
}
