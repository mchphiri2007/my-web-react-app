// src/pages/Projects.jsx
import React from "react";
import { Grid, Card, CardMedia, CardContent, Typography, CardActionArea } from "@mui/material";
import { projects } from "../data/projects";

const Projects = () => {
  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4" gutterBottom style={{ textAlign: "center", marginBottom: 40 }}>
        My Projects
      </Typography>

      <Grid container spacing={4}>
        {projects.map((project, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card elevation={5} sx={{ transition: "0.3s", "&:hover": { transform: "scale(1.05)" } }}>
              <CardActionArea href={project.link} target="_blank">
                <CardMedia
                  component="img"
                  height="180"
                  image={project.image}
                  alt={project.title}
                />
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {project.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {project.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Projects;