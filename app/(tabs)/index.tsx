import {createHomeStyles} from "@/assets/styles/home.styles";
import {api} from "@/convex/_generated/api";
import useTheme, {ColorScheme} from "@/hooks/use-theme";
import {useMutation, useQuery} from "convex/react";
import {Link} from "expo-router";
import { Alert, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Header from "@/components/Header";
import TodoInput from "@/components/TodoInput";
import LoadingSpinner from "@/components/LoadingSpinner";
import {FlatList} from "react-native";
import {Doc, Id} from "@/convex/_generated/dataModel";
import {Ionicons} from "@expo/vector-icons";
import EmptyState from "@/components/EmptyState";
import { deleteTodo } from "@/convex/todos";
import { useState } from "react";

type Todo = Doc<"todos">

export default function Index() {
  const { toggleDarkMode, colors  } = useTheme();

  const [editingId, setEditingId] = useState<Id<"todos"> | null>(null);
  const [editText , setEditText ] = useState("");  
  const [isEditing, setIsEditing] = useState(false);

  const todos      = useQuery(api.todos.getTodos);
  const clearTodos = useMutation(api.todos.clearTodos);
  const toggleTodo = useMutation(api.todos.toggleTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);
  const updateTodo = useMutation(api.todos.updateTodo);

  const isLoading = todos === undefined;

  if (isLoading) {
    return <LoadingSpinner/>
  }

  const handleToggleTodo = async (id:Id<"todos">) => {
    try {
      await toggleTodo({ id : id })
    } 
    catch(error) {
      console.log(error);
      Alert.alert("Error", "Error toggling todo");
    }
  }

  const handleDeleteTodo = async (id: Id<"todos">) => {
    if (Platform.OS === "web") {
      const delete_item = window.confirm("Are sure you really want to delete this todo?");

      if (delete_item) {
        await deleteTodo({ id });
      }
      else {
        console.log("It was a mistake. User doesnt want to delete this todo.");
      }
    }
    else {
      Alert.alert("Delete Todo", "Are you sure you really want to delete this todo?", [
        { text: "Cancel", style:"cancel" },
        { text: "Delete", style: "destructive", onPress: () => deleteTodo({ id }) }
      ])
    }
  }

  const handleEditTodo = (todo:Todo) => {
    setEditText(todo.text);
    setEditingId(todo._id);
    setIsEditing(true);
  }

  const handleCancelEdit = () => {
    setEditText("");
    setEditingId(null);
    setIsEditing(false);
  }

  const handleSaveEdit = async () => {
    if (editingId) {
      try {
        await updateTodo({ id:editingId, text:editText });
        setEditText("");
        setEditingId(null);
        setIsEditing(false);
      }
      catch(error) {
        console.log("Error saving updates!");
        Alert.alert("Error", "There was an error trying to update todo!"); 
      }
    }
  }

  const renderTodoItem = ({item} : {item:Todo}) => {
    return (
      <View style={styles.todoItemWrapper}>
        <LinearGradient
          colors={colors.gradients.surface}
          style={styles.todoItem}
          start={{ x:0, y:0 }}
          end={{ x:1, y:0  }}
        >
          <TouchableOpacity
            style={styles.checkbox}
            activeOpacity={0.7}
            onPress={() => handleToggleTodo(item._id)}
          >
            <LinearGradient
              colors={item.isCompleted ? colors.gradients.success : colors.gradients.muted}
              style={[
                styles.checkboxInner,
                { borderColor: item.isCompleted ? "transparent" :  colors.border }
              ]}
            >
              {
                item.isCompleted &&
                  <Ionicons name="checkmark" size={18} color={"#fff"} />
              }
            </LinearGradient>
          </TouchableOpacity>

          {
            (!isEditing) ? (
              <View style={styles.todoTextContainer}>
                <Text
                  style={[styles.todoText, 
                    item.isCompleted && {
                      textDecorationLine: "line-through",
                      color: colors.textMuted,
                      opacity: 0.5
                    }
                  ]}
                >
                  {item.text}
                </Text>

                <View style={styles.todoActions}>
                  <TouchableOpacity onPress={() => handleEditTodo(item)}>
                    <LinearGradient 
                      colors={colors.gradients.warning}
                      style={styles.actionButton}
                    >
                      <Ionicons name="pencil" size={14} color={"#fff"} />
                    </LinearGradient>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => handleDeleteTodo(item._id)}>
                    <LinearGradient
                      colors={colors.gradients.danger}
                      style={styles.actionButton}
                    >
                      <Ionicons name="trash" size={14} color={"#fff"}/>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <View style={styles.editContainer}>
                <TextInput
                  style={styles.editInput}
                  value={editText}
                  onChangeText={setEditText}
                  autoFocus
                  placeholder="Edit todo..."
                  placeholderTextColor={colors.textMuted}
                ></TextInput>
                <View style={styles.todoActions}>
                  <TouchableOpacity onPress={handleSaveEdit} activeOpacity={0.8}>
                    <LinearGradient colors={colors.gradients.success} style={styles.editButton}>
                      <Ionicons name="checkmark" size={16} color={"#fff"}/>
                      <Text style={styles.editButtonText}>Save</Text>
                    </LinearGradient>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={handleCancelEdit} activeOpacity={0.8}>
                    <LinearGradient colors={colors.gradients.muted} style={styles.editButton}>
                      <Ionicons name="close" size={16} color={"#fff"}/>
                      <Text style={styles.editButtonText}>Cancel</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            )
          }

        </LinearGradient>
      </View>
    )
  }

  const styles = createHomeStyles(colors);

  return (
    <LinearGradient colors={colors.gradients.background} style={styles.container}>
      <StatusBar barStyle={colors.statusBarStyle}/>

      <SafeAreaView style={styles.safeArea}>
        <Header/>

        <TodoInput/>

        <FlatList
          data={todos}
          renderItem={renderTodoItem}
          keyExtractor={(item) => item._id}
          style={styles.todoList}
          contentContainerStyle={styles.todoListContent}
          ListEmptyComponent={<EmptyState/>}
        />
      </SafeAreaView>

    </LinearGradient>
  );
}
