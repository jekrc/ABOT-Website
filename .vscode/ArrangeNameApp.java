import javax.swing.*;
import java.awt.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

public class ArrangeNameApp extends JFrame {
    private JTextField txtLastName, txtFirstName, txtMiddleName, txtArrangedName;
    private JButton btnFML, btnLFM, btnClose;

    public ArrangeNameApp() {
        setTitle("Arrange Your Name Program");
        setSize(420, 380);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
        setLayout(null);

        // Last Name Label & Field
        JLabel lblLastName = new JLabel("Last Name:");
        lblLastName.setBounds(40, 25, 100, 25);
        add(lblLastName);

        txtLastName = new JTextField();
        txtLastName.setBounds(140, 25, 220, 25);
        add(txtLastName);

        // First Name Label & Field
        JLabel lblFirstName = new JLabel("First Name:");
        lblFirstName.setBounds(40, 75, 100, 25);
        add(lblFirstName);

        txtFirstName = new JTextField();
        txtFirstName.setBounds(140, 75, 220, 25);
        add(txtFirstName);

        // Middle Name Label & Field
        JLabel lblMiddleName = new JLabel("Middle Name:");
        lblMiddleName.setBounds(40, 125, 100, 25);
        add(lblMiddleName);

        txtMiddleName = new JTextField();
        txtMiddleName.setBounds(140, 125, 220, 25);
        add(txtMiddleName);

        // Arrange Buttons
        JLabel lblArrange = new JLabel("Arrange:");
        lblArrange.setBounds(40, 180, 80, 25);
        add(lblArrange);

        btnFML = new JButton("FML");
        btnFML.setBounds(140, 180, 80, 30);
        add(btnFML);

        btnLFM = new JButton("LFM");
        btnLFM.setBounds(230, 180, 80, 30);
        add(btnLFM);

        // Arranged Name Output Field (Non-editable)
        txtArrangedName = new JTextField();
        txtArrangedName.setBounds(40, 235, 320, 30);
        txtArrangedName.setEditable(false); // Requirement (1)
        add(txtArrangedName);

        // Close Button
        btnClose = new JButton("Close");
        btnClose.setBounds(160, 285, 90, 35);
        add(btnClose);

        // Action Listener for FML Button
        btnFML.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                try {
                    processArrangement("FML");
                } catch (Exception ex) {
                    JOptionPane.showMessageDialog(null, "Error: " + ex.getMessage(), 
                            "Invalid Input", JOptionPane.ERROR_MESSAGE);
                }
            }
        });

        // Action Listener for LFM Button
        btnLFM.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                try {
                    processArrangement("LFM");
                } catch (Exception ex) {
                    JOptionPane.showMessageDialog(null, "Error: " + ex.getMessage(), 
                            "Invalid Input", JOptionPane.ERROR_MESSAGE);
                }
            }
        });

        // Action Listener for Close Button
        btnClose.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                JOptionPane.showMessageDialog(null, "Thank you!", "Exit", JOptionPane.INFORMATION_MESSAGE);
                System.exit(0);
            }
        });
    }

    private void processArrangement(String type) {
        String ln = txtLastName.getText().trim();
        String fn = txtFirstName.getText().trim();
        String mn = txtMiddleName.getText().trim();

        // Exception check for blank fields
        if (ln.isEmpty() || fn.isEmpty() || mn.isEmpty()) {
            throw new IllegalArgumentException("All name fields must be filled out.");
        }

        // Requirement (2): Prompt user with confirmation dialog "Are you sure?"
        int confirm = JOptionPane.showConfirmDialog(this, "Are you sure?", "Confirm Arrangement", JOptionPane.YES_NO_OPTION);

        if (confirm == JOptionPane.YES_OPTION) {
            if (type.equals("FML")) {
                // First Middle Last formatting
                txtArrangedName.setText(fn + " " + mn + " " + ln);
                // Set font to Bold-Italic, reset color to black
                txtArrangedName.setFont(new Font("Arial", Font.BOLD | Font.ITALIC, 13));
                txtArrangedName.setForeground(Color.BLACK);
            } else if (type.equals("LFM")) {
                // Last First Middle formatting
                txtArrangedName.setText(ln + " " + fn + " " + mn);
                // Set font to plain, text color to red
                txtArrangedName.setFont(new Font("Arial", Font.PLAIN, 13));
                txtArrangedName.setForeground(Color.RED); // Requirement: text color to red for LFM only
            }
        } else {
            // Otherwise (if NO), clear all the textboxes
            txtLastName.setText("");
            txtFirstName.setText("");
            txtMiddleName.setText("");
            txtArrangedName.setText("");
            txtArrangedName.setFont(new Font("Arial", Font.PLAIN, 13));
            txtArrangedName.setForeground(Color.BLACK);
        }
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(new Runnable() {
            @Override
            public void run() {
                new ArrangeNameApp().setVisible(true);
            }
        });
    }
}