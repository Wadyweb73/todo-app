import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const getTodos = query({
    handler: async (context) => {
        const todos = await context.db.query("todos").order('desc').collect();

        return todos;
    }
});

export const addTodo = mutation({
    args: {text:v.string()},
    handler: async (context, args) => {
        const todoId = await context.db.insert("todos", {
            text: args.text,
            isCompleted: false
        });

        return todoId;
    }
});

export const toggleTodo = mutation({
    args: {id:v.id("todos")},
    handler: async (context, args) => {
        const todo = await context.db.get(args.id);
        
        if (!todo) {
            throw new Error("Todo Not Found!");
        }
        else {
            await context.db.patch(args.id, {
                isCompleted: !todo.isCompleted
            })
        }
    }
});

export const updateTodo = mutation({
    args: {
        id: v.id("todos"),
        text: v.string()
    },
    handler: async (context, args) => {
        await context.db.patch(args.id, {
            text: args.text
        });
    }
});

export const deleteTodo = mutation({
    args: {id:v.id("todos")},
    handler: async (context, args) => {
        const todo = await context.db.get(args.id);

        if (!todo) {
            throw new Error("Todo Not Found!");
        }
        else {
            await context.db.delete(args.id);
        }
    }
});

export const clearTodos = mutation({
    handler: async (context) => {
        const todos = await context.db.query("todos").collect();

        for (const todo of todos) {
            await context.db.delete(todo._id);
        }

        return { deleteCount: todos.length };
    }
})
