import javax.swing.*;
import java.awt.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

public class MixColorsAndFontsFrame extends JFrame {
    private JCheckBox redCheckBox;
    private JCheckBox yellowCheckBox;
    private JCheckBox boldCheckBox;
    private JCheckBox italicCheckBox;
    private JTextField outputTextField;
    private JButton okButton;

    public MixColorsAndFontsFrame() {
        // Frame Settings
        setTitle("Mixing Colors and Fonts");
        frameSetup();
    }

    private void frameSetup() {
        setSize(380, 260);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
        setLayout(null);

        // Checkboxes Setup
        redCheckBox = new JCheckBox("Red");
        redCheckBox.setBounds(30, 30, 90, 25);
        add(redCheckBox);

        boldCheckBox = new JCheckBox("Bold");
        boldCheckBox.setBounds(180, 30, 90, 25);
        add(boldCheckBox);

        yellowCheckBox = new JCheckBox("Yellow");
        yellowCheckBox.setBounds(30, 70, 90, 25);
        add(yellowCheckBox);

        italicCheckBox = new JCheckBox("Italic");
        italicCheckBox.setBounds(180, 70, 90, 25);
        add(italicCheckBox);

        // OK Button
        okButton = new JButton("OK");
        okButton.setBounds(110, 110, 120, 30);
        add(okButton);

        // Output Text Field (Non-editable)
        outputTextField = new JTextField();
        outputTextField.setBounds(30, 160, 300, 30);
        outputTextField.setEditable(false); // Must not be editable
        outputTextField.setHorizontalAlignment(JTextField.CENTER);
        add(outputTextField);

        // Button Action Listener
        okButton.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                processSelection();
            }
        });
    }

    private void processSelection() {
        boolean isRed = redCheckBox.isSelected();
        boolean isYellow = yellowCheckBox.isSelected();
        boolean isBold = boldCheckBox.isSelected();
        boolean isItalic = italicCheckBox.isSelected();

        // If NO item is checked, NO text will be displayed
        if (!isRed && !isYellow && !isBold && !isItalic) {
            outputTextField.setText("");
            return;
        }

        // Build the dynamic message string based on selections
        StringBuilder textBuilder = new StringBuilder("I'm");
        if (isRed) textBuilder.append(" Red");
        if (isYellow) textBuilder.append(" Yellow");
        if (isBold) textBuilder.append(" Bold");
        if (isItalic) textBuilder.append(" Italic");

        outputTextField.setText(textBuilder.toString());

        // Determine Font Style
        int fontStyle = Font.PLAIN;
        if (isBold && isItalic) {
            fontStyle = Font.BOLD | Font.ITALIC;
        } else if (isBold) {
            fontStyle = Font.BOLD;
        } else if (isItalic) {
            fontStyle = Font.ITALIC;
        }
        
        // Apply font style to the text field with a standard size
        outputTextField.setFont(new Font("Arial", fontStyle, 14));

        // Determine Color (Combination of Red & Yellow is Orange)
        if (isRed && isYellow) {
            outputTextField.setForeground(new Color(255, 140, 0)); // Orange
        } else if (isRed) {
            outputTextField.setForeground(Color.RED);
        } else if (isYellow) {
            // Using a darker yellow/gold so it's readable on a white text field background
            outputTextField.setForeground(new Color(204, 204, 0)); 
        } else {
            outputTextField.setForeground(Color.BLACK);
        }
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(new Runnable() {
            @Override
            public void run() {
                new MixColorsAndFontsFrame().setVisible(true);
            }
        });
    }
}