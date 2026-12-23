export async function onRequest(context) {
    const response = await fetch("https://company.alreflections.net/custom/assets/json/projects.json");
    const data = await response.json();
    return Response.json(data);
}