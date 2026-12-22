const callback = () =>{
    console.log("callback function"

    );

    
};

const promise = new Promise((resolve, reject) => {
    let success = true;
     if (success) {
        resolve ('success');
     }else {
        reject("failed");

     }
     
    
})

promise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Completed");
    });
    

    async function getData() {
    const result = await promise;
    console.log(result);
}


fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    });