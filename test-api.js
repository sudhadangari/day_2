import axios from 'axios';

const test = async () => {
    try {
        console.log('Testing GET /patients...');
        const resGetBefore = await axios.get('http://localhost:5000/patients');
        console.log('GET response:', resGetBefore.data);

        console.log('\nTesting POST /patients...');
        const resPost = await axios.post('http://localhost:5000/patients', {
            name: 'Test Patient',
            age: 30,
            disease: 'Test Disease'
        });
        console.log('POST response:', resPost.data);

        console.log('\nTesting GET /patients again...');
        const resGetAfter = await axios.get('http://localhost:5000/patients');
        console.log('GET response after POST:', resGetAfter.data);
    } catch (error) {
        console.error('Error during test:', error.message);
        if (error.response) {
            console.error('Response data:', error.response.data);
        }
    }
};

test();
