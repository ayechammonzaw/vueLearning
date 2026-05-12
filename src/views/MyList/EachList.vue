<template>
  <div class="3">
    <h1><slot>This is slot Test</slot></h1>
  </div>
</template>

<script>
export default {
    name: "EachList",
        data() {
            return {
               listText : " ",
               isEdit : true,
            }
        },
        methods: {
            saveText() {
                this.isEdit = false;
            },
            editText() {
                this.isEdit = true;
            }
        }
};
</script>
