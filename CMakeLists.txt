cmake_minimum_required(VERSION 3.10)
project(opengl-course)

# Set C++ standard
set(CMAKE_CXX_STANDARD 23)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# GLFW
add_subdirectory(external/glfw-3.4)

# Find OpenGL package
find_package(OpenGL REQUIRED)

# Include directories
include_directories(include)

add_executable(${PROJECT_NAME}
    src/main.cpp
    src/glad.c
)

# Link GLFW, OpenGL, and Assimp
target_link_libraries(${PROJECT_NAME} glfw OpenGL::GL)