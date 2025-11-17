const admin = require('firebase-admin');



// Carga del archivo de credenciales del service account

const serviceAccount = require('./serviceAccountKey.json');



// Inicializar el SDK de Firebase Admin

admin.initializeApp({

    credential: admin.credential.cert(serviceAccount),

});



// TODO: pega aquí el token FCM que te dio la app Flutter

const deviceToken = 'ezCvZvkuSyqZPAf8ZdnZM-:APA91bHXA1DY3XAmDVJ5VKpF9GYbjNc5NO2zOmH2u9zIela-YM_i7o4sjMyOAVNuKPx6M2cveo2IC48EZcJ5XY1cjKlW0LW5zm3HM1CgwTU6BqHcNxljTAI';



async function sendPush() {

    const message = {

        token: deviceToken,

        notification: {

            title: 'Hola desde Firebase Admin',

            body: 'Este es un mensaje enviado con la API v',

        },

        data: {

            origen: 'node-demo',

            tipo: 'prueba',

        },

    };



    try {

        const response = await admin.messaging().send(message);

        console.log('✅ Mensaje enviado correctamente:', response);

    } catch (error) {

        console.error('❌ Error al enviar mensaje:', error);

    }

}



sendPush();