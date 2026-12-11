import { Box, Grid, Pagination, Stack, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";

import PostCard from "./PostCard";
import axios from "axios";

const Posts = () => {
  const isDevelopment = import.meta.env.MODE === "development";
  const baseUrl = isDevelopment
    ? import.meta.env.VITE_API_BASE_URL_LOCAL
    : import.meta.env.VITE_API_BASE_URL_PROD;
  const [recipe, setRecipe] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const isDevelopment = import.meta.env.MODE === "development";
      const baseUrl = isDevelopment
        ? import.meta.env.VITE_API_BASE_URL_LOCAL
        : import.meta.env.VITE_API_BASE_URL_PROD;
      try {
        await axios
          // .get(`${import.meta.env.VITE_API_URL}/api/recipes/`)
          .get(`${baseUrl}/api/recipes/`)
          .then((res) => {
            setRecipe(res.data);
          });
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  const [popular, setPopular] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const isDevelopment = import.meta.env.MODE === "development";
      const baseUrl = isDevelopment
        ? import.meta.env.VITE_API_BASE_URL_LOCAL
        : import.meta.env.VITE_API_BASE_URL_PROD;
      try {
        await axios
          // .get(`${import.meta.env.VITE_API_URL}/api/PopularPostsApiView/`)
          .get(`${baseUrl}/api/PopularPostsApiView/`)
          .then((res) => {
            setPopular(res.data);
          });
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  // const [page, setPage] = useState(1);

  // const handleChange = (e, p) => {
  //   setPage(p);
  // };

  return (
    <>
      <Box>
        <Typography variant="h4" align="center">
          Свежие рецепты
        </Typography>
        <Grid
          container
          columnSpacing={{ xs: 0, sm: 1, md: 1 }}
          direction={"column"}
        >
          {recipe.map((post) => (
            <Grid key={post.id} item xs>
              <PostCard
                title={post.title}
                excerpt={post.excerpt}
                image={post.image}
                recipeHref={`/details/${post.slug}`}
                myDirection={"flex"}
              />
            </Grid>
          ))}
        </Grid>
        <Typography
          variant="h4"
          bgcolor={"black"}
          color="white"
          align="center"
          mt={4}
          mb={4}
        >
          Самое Популярное
        </Typography>
        <Grid
          container
          columnSpacing={{ xs: 0, sm: 1, md: 1 }}
          direction={"row"}
        >
          {popular.map((popular, index) => (
            <Grid key={index} item md={6} xs={6}>
              <PostCard
                title={popular.title}
                excerpt={popular.excerpt}
                // image={`${import.meta.env.VITE_API_URL}${popular.image}`}
                image={`${baseUrl}${popular.image}`}
                recipeHref={`/details/${popular.slug}`}
                myDirection={"block"}
              />
            </Grid>
          ))}
        </Grid>
        <Stack
          spacing={2}
          mt={3}
          mb={3}
          justifyContent="center"
          alignItems={"center"}
        >
          <Pagination
            count={5}
            color={"warning"}
            //  onChange={handleChange}
          />
        </Stack>
      </Box>
    </>
  );
};

export default Posts;
