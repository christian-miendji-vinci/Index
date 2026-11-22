import { Button, Card, CardActions, CardContent, Grid, Stack, Typography } from "@mui/material";
import catalogue from "../data/productsData";
//import NotrePanier from "../data/panierData";
import { useState } from "react";

export interface OnePanier {
    productId : number;
    quantity : number;
}



const ListProducts = () => {
    const [panier , setPanier] = useState<OnePanier[]>([]) ;
    //const [incr , decr] = useState<number>(1) ;

    const handleClickIncrement = (productId: number) => {
           setPanier(prevPanier =>
                   prevPanier.map(item =>
                   item.productId === productId
                   ? { ...item, quantity: item.quantity + 1 }
                   : item
                   )
            );
    };

     const handleClickDecrement= (productId: number) => {
           setPanier(prevPanier =>
                   prevPanier.map(item =>
                   item.productId === productId
                   ? { ...item, quantity: item.quantity - 1 }
                   : item
                   )
            );
    };
     
    const handleClick = (productId: number) => {
        setPanier(prevPanier => {
             // 1. Chercher si le produit existe déjà
              const existing = prevPanier.find(item => item.productId === productId);

              // 2. S'il existe → incrémenter la quantité
                 if (existing) return prevPanier ; // si ça existe on garde le meme tableau sans rien changer

            // 3. Sinon → ajouter avec quantity = 1
            return [...prevPanier, { productId , quantity: 1 }]; // si ça n'existe pas on change le tableau : juste en changeant le produit donc la quantité à changer !!
        });
    };
    
    const removePanier = (ProductId : number) => {
       setPanier(panier.filter((pan ) => pan.productId !== ProductId)) ;
    } ;
    
    function calculerPrixTotal(productId : number) : number | undefined {
             const pan = panier.find((p) => p.productId === productId) ;
             const oneproduct = catalogue.find((cat) => cat.id === productId) ;

             if(pan && oneproduct) {
                return pan.quantity * oneproduct.prix ;
             }
            
             return undefined ;
    }

    function alltotalPanier() : number | undefined {
        if(panier.length === 0) return 0;

        const totaux = panier.map((pid) => calculerPrixTotal(pid.productId)) ;

        if(totaux.some(t => t === undefined)) return undefined ;

        const somme = totaux.reduce( (a, b) => (a === undefined || b === undefined) ? undefined : a + b , 0) ;
       // if(somme ===  undefined) return 0;

        return somme ;
    }

    return (
        <Grid container spacing={3}>
            {
                catalogue.map((cat) => (
                    <Grid key={cat.id} size={{ xs: 12 , md: 4 , sm: 6}}>
                        <Card sx={{ maxWidth: 250}}>
                            <CardContent>
                                <Typography variant="h6" component="h2">
                                 Numéro Produit : {cat.id}
                                </Typography>
                                 <Typography variant="h6" component="h2">
                                  Name: : {cat.nom}
                                </Typography>
                                <Typography variant="h6" component="h2">
                                  Price: {cat.prix}$
                                </Typography>
                            </CardContent>
                            <CardActions>
                                <Button size="small" onClick={() => handleClick(cat.id)}>Ajouter au panier</Button>
                            </CardActions>
                        </Card>
                    </Grid>


                ))
            }
            
            <br />
            <Typography>Notre panier ci dessous :</Typography>
           
               
               {
                 panier.map((pan) => (
                    <Stack key={pan.productId} direction="row">
                     <Typography > Panier avec le Numero = {pan.productId} et de Quantite = {pan.quantity} et de Prix Total = {calculerPrixTotal(pan.productId)}$  </Typography>
                     <Button disabled={pan.quantity == 0} onClick={() => handleClickDecrement(pan.productId)}>-</Button>
                    <Button onClick={() => handleClickIncrement(pan.productId)}>+</Button>
                    <Button onClick={() => removePanier(pan.productId)} >Retirer Panier</Button>
                    </Stack> 
                 ))
               }
            <Typography>Le montant total de notre panier est alors de : {alltotalPanier()}$</Typography>   
          
        </Grid>
        
    ) ;

} ;

export default ListProducts ;