const express = require('express');
const sequelize = require('./bd/conexion');
const Product = require('./models/Product');

const app = express();

app.use(express.json());

app.get('/api/avg-value-by-category', async (req,resp)=>{
    try {

        const data= await Product.findAll({
            attributes: [
                'categoryCode', 
                [sequelize.fn('AVG', sequelize.col('value')), 'avg_value']],
            group: ['categoryCode'],
        });

        if(data.length === 0){
            resp.status(400).json({message: 'No se encontraron datos'});
        }
        else{
            resp.status(200).json(data);
        }
       
            
    } catch (error) {
        resp.status(500).json({message: 'Error al obtener los datos' + error});
    }
});

app.get('/api/count-product-by-brand', async (req,resp)=>{


    try {

        const data= await Product.findAll({
            attributes: [
                'brandCode',
                [sequelize.fn('COUNT', sequelize.col('*')), 'product_count']],
            group: ['brandCode'],
        })

        if(data.length === 0){
            resp.status(400).json({message: 'No se encontraron datos'});
        }
        else{
            resp.status(200).json(data);
        }
        
    } catch (error) {
        resp.status(500).json({message: 'Error al obtener los datos' + error});

    }
});

app.listen(5000, () => {
    console.log('Servidor corriendo en el puerto 5000');
});