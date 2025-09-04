TypeError: /app/src/nodeJs2/docs/event-guide.ejs:43
41|
42| <% for (const dbObject of dataModel.objects) { -%>

> > 43| <%

    44| const prefix = dataModel.serviceModel.serviceCodename.toLowerCase() +
    45|                '-dbevent-' +
    46|                dbObject.objectName.toLowerCase();

props.includes is not a function
