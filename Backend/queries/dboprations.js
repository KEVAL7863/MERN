const pool = require('../db/connectionobj');

const getusers = (request, response) => {
    pool.query('SELECT * FROM test', (error, results) => {
        if (error) {
            throw error;
        }
        response.status(200).json(results.rows);
    });
}

const saveuser = (request, response) => {
    const { name, run, country } = request.body;


    pool.query(
        'INSERT INTO test (name, run, country) VALUES ($1, $2, $3)',
        [name, run, country],
        (error, results) => {
            if (error) {
                throw error;
            }
            response.status(200).send("User added successfully");
        }
    );
}


const updateuser = (request, response) => {
    const { name, run, country, id } = request.body;
    pool.query(
        'UPDATE test SET name = $1, run = $2, country = $3 WHERE id = $4',
        [name, run, country, id], (error, results) => {
            if (error) {
                throw error;
            }
            response.status(200).send("User updated successfully");
        });
}

const deleteuser = (request, response) => {
    const { id } = request.body;
    pool.query(
        'DELETE FROM test WHERE id = $1',
        [id], (error, results) => {
            if (error) {
                throw error;
            }
            response.status(200).send("User deleted successfully");
        });
} 
module.exports = {
    getusers,
    saveuser,
    updateuser,
    deleteuser
};