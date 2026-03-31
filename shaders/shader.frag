#version 330 core

layout (location = 0) out vec4 out_color;

in vec3 v_color;
in vec3 v_position;

uniform float u_time;

void main()
{
    out_color = vec4((sin(v_position + u_time) + 1)/2, 1.0);
}