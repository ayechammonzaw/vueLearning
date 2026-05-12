<template>
    <div>
        <h1>{{ titleText }}</h1>
        <h1>{{ PramText }}</h1>
        <div class="" v-for="(item,index) in tasks"   :key="index">
            <p>{{ item.name }}</p>
        </div>
    </div>
</template>

<script>
    export default {
         name: 'SingleList',
         props : {
            titleText :{
                type : String,
                required : true,
                default : 'This is default text',
            },
            PramText :{
                type : Number,
                required : true,
                validator (value) {
                    return value >10
                },
            }
         },
         data() {
            return { 
                title : 'SingleList',
                tasks:[
                {
                name: 'Flower',
                status : 'Available',
            },
            {
                name: 'Tree',
                status : 'Unavailable',
            }
         ],
        } 
    }
}
</script>

