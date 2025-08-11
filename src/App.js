import React from "react";
import { Container, Typography, Button, Grid, Card, CardContent, CardMedia } from "@mui/material";

function App() {
  const products = [
    { name: "Pikachu TCG Set", price: 20, image: "/path-to-pikachu-image.jpg" },
    { name: "Charizard TCG Set", price: 50, image: "/path-to-charizard-image.jpg" },
    { name: "Eevee TCG Set", price: 30, image: "/path-to-eevee-image.jpg" }
  ];

  return (
    <Container>
      <Typography variant="h2" align="center" gutterBottom>
        Hatamon TCG
      </Typography>
      <Typography variant="h5" align="center" paragraph>
        Welcome to the best place to find Pokémon TCG products!
      </Typography>
      
      <Grid container spacing={4} justifyContent="center">
        {products.map((product, index) => (
          <Grid item key={index} xs={12} sm={6} md={4}>
            <Card>
              <CardMedia
                component="img"
                height="140"
                image={product.image}
                alt={product.name}
              />
              <CardContent>
                <Typography variant="h6">{product.name}</Typography>
                <Typography variant="body1">Price: ${product.price}</Typography>
                <Button variant="contained" fullWidth>Add to Cart</Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default App;
