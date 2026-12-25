var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// entrega os arquivos da pasta wwwroot para o navegador
app.UseDefaultFiles(); // abre o index.html de cada pasta
app.UseStaticFiles();

app.Run();
