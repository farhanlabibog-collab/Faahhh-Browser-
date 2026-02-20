import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.Button;
import javafx.scene.control.TextField;
import javafx.scene.layout.BorderPane;
import javafx.scene.layout.HBox;
import javafx.scene.web.WebEngine;
import javafx.scene.web.WebView;
import javafx.stage.Stage;

public class FaahhhBrowser extends Application {

    @Override
    public void start(Stage stage) {

        WebView webView = new WebView();
        WebEngine engine = webView.getEngine();

        TextField addressBar = new TextField();
        addressBar.setPromptText("Search or enter website...");
        addressBar.setOnAction(e -> load(engine, addressBar.getText()));

        Button back = new Button("←");
        back.setOnAction(e -> {
            if (engine.getHistory().getCurrentIndex() > 0) {
                engine.getHistory().go(-1);
            }
        });

        Button forward = new Button("→");
        forward.setOnAction(e -> {
            if (engine.getHistory().getCurrentIndex() + 1 
                < engine.getHistory().getEntries().size()) {
                engine.getHistory().go(1);
            }
        });

        Button reload = new Button("⟳");
        reload.setOnAction(e -> engine.reload());

        HBox topBar = new HBox(10, back, forward, reload, addressBar);
        topBar.setStyle("-fx-padding: 10;");

        BorderPane root = new BorderPane();
        root.setTop(topBar);
        root.setCenter(webView);

        Scene scene = new Scene(root, 1200, 800);
        scene.getStylesheets().add("style.css");

        stage.setTitle("Faahhh Browser");
        stage.setScene(scene);
        stage.show();

        engine.load("file:home.html");
    }

    private void load(WebEngine engine, String input) {

        if (input == null || input.trim().isEmpty()) return;

        input = input.trim();

        if (input.startsWith("http://") || input.startsWith("https://")) {
            engine.load(input);
        } 
        else if (input.contains(".")) {
            engine.load("https://" + input);
        } 
        else {
            engine.load("https://www.bing.com/search?q=" 
                        + input.replace(" ", "+"));
        }
    }

    public static void main(String[] args) {
        launch();
    }
}