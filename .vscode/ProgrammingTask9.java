import javax.swing.*;
import java.awt.*;
import java.awt.event.*;

public class ProgrammingTask9 extends JFrame implements ActionListener {

    private static final String[] YEAR_LEVELS = {" ", "1st Year", "2nd Year", "3rd Year", "4th Year", "5th Year"};

    private final JTextField txtName = new JTextField(20);
    private final JTextField txtUnits = new JTextField(20);
    private final JComboBox<String> cboYear = new JComboBox<>(YEAR_LEVELS);

    private final JCheckBox chkLab = new JCheckBox("Laboratory Fee P200");
    private final JCheckBox chkCouncil = new JCheckBox("Student Council P50");
    private final JCheckBox chkRegCard = new JCheckBox("Registration Card P50");
    private final JCheckBox chkStudentId = new JCheckBox("Student ID P50");
    private final JCheckBox chkCatalyst = new JCheckBox("Catalyst P50");
    private final JCheckBox chkMisc = new JCheckBox("Other Miscellaneous P100");

    private final JRadioButton rdoNon = new JRadioButton("Non-Scholar", true);
    private final JRadioButton rdoFull = new JRadioButton("Full Scholar");
    private final JRadioButton rdoPartial = new JRadioButton("Partial Scholar");

    private final JTextField txtTotal = new JTextField(20);

    private final JButton btnCompute = new JButton("COMPUTE");
    private final JButton btnClear = new JButton("CLEAR");

    public ProgrammingTask9() {
        super("Programming Task #9");
        setDefaultCloseOperation(EXIT_ON_CLOSE);

        // Total Amount must not be editable
        txtTotal.setEditable(false);

        // Only one scholarship option can be chosen at a time
        ButtonGroup scholarGroup = new ButtonGroup();
        scholarGroup.add(rdoNon);
        scholarGroup.add(rdoFull);
        scholarGroup.add(rdoPartial);

        btnCompute.addActionListener(this);
        btnClear.addActionListener(this);

        // Other Fees panel (2 rows x 3 columns)
        JPanel feesPanel = new JPanel(new GridLayout(2, 3, 10, 5));
        feesPanel.add(chkLab);
        feesPanel.add(chkCouncil);
        feesPanel.add(chkRegCard);
        feesPanel.add(chkStudentId);
        feesPanel.add(chkCatalyst);
        feesPanel.add(chkMisc);

        // Scholarship Grants panel
        JPanel scholarPanel = new JPanel(new FlowLayout(FlowLayout.LEFT, 10, 0));
        scholarPanel.add(rdoNon);
        scholarPanel.add(rdoFull);
        scholarPanel.add(rdoPartial);

        // Buttons panel
        JPanel buttonPanel = new JPanel(new FlowLayout(FlowLayout.CENTER, 15, 0));
        buttonPanel.add(btnCompute);
        buttonPanel.add(btnClear);

        // Main form layout
        JPanel form = new JPanel(new GridBagLayout());
        form.setBorder(BorderFactory.createEmptyBorder(15, 15, 15, 15));
        GridBagConstraints gbc = new GridBagConstraints();
        gbc.insets = new Insets(6, 6, 6, 6);
        gbc.anchor = GridBagConstraints.WEST;
        gbc.fill = GridBagConstraints.HORIZONTAL;

        addRow(form, gbc, 0, "Student Name:", txtName);
        addRow(form, gbc, 1, "Units Enrolled:", txtUnits);
        addRow(form, gbc, 2, "Year Level:", cboYear);
        addRow(form, gbc, 3, "Other Fees:", feesPanel);
        addRow(form, gbc, 4, "Scholarship Grants:", scholarPanel);
        addRow(form, gbc, 5, "Total Amount:", txtTotal);

        gbc.gridx = 0;
        gbc.gridy = 6;
        gbc.gridwidth = 2;
        gbc.anchor = GridBagConstraints.CENTER;
        form.add(buttonPanel, gbc);

        add(form);
        pack();
        setLocationRelativeTo(null);
        setResizable(false);

        resetForm(); // default values upon load
    }

    private void addRow(JPanel panel, GridBagConstraints gbc, int row, String label, JComponent field) {
        gbc.gridx = 0;
        gbc.gridy = row;
        gbc.gridwidth = 1;
        gbc.weightx = 0;
        gbc.anchor = GridBagConstraints.NORTHWEST;
        panel.add(new JLabel(label), gbc);

        gbc.gridx = 1;
        gbc.weightx = 1;
        panel.add(field, gbc);
    }

    @Override
    public void actionPerformed(ActionEvent e) {
        if (e.getSource() == btnCompute) {
            compute();
        } else if (e.getSource() == btnClear) {
            resetForm();
        }
    }

    private void compute() {
        boolean valid = true;

        // Validate Units Enrolled: must be a positive integer
        int units = 0;
        try {
            units = Integer.parseInt(txtUnits.getText().trim());
            if (units <= 0) {
                throw new NumberFormatException("Not positive");
            }
        } catch (NumberFormatException ex) {
            JOptionPane.showMessageDialog(this,
                    "Please input a correct positive integer value for Units Enrolled.",
                    "Invalid Units Enrolled", JOptionPane.ERROR_MESSAGE);
            txtUnits.requestFocus();
            valid = false;
        }

        // Validate Year Level: blank is not allowed
        int yearIndex = cboYear.getSelectedIndex();
        if (yearIndex <= 0) {
            JOptionPane.showMessageDialog(this,
                    "Please choose a correct Year Level.",
                    "Invalid Year Level", JOptionPane.ERROR_MESSAGE);
            valid = false;
        }

        if (!valid) {
            return;
        }

        // Year Level Fee: 1st = 100, 2nd = 200, ... 5th = 500
        int yearLevelFee = yearIndex * 100;

        // Other Fees based on the checked items
        int otherFees = 0;
        if (chkLab.isSelected()) otherFees += 200;
        if (chkCouncil.isSelected()) otherFees += 50;
        if (chkRegCard.isSelected()) otherFees += 50;
        if (chkStudentId.isSelected()) otherFees += 50;
        if (chkCatalyst.isSelected()) otherFees += 50;
        if (chkMisc.isSelected()) otherFees += 100;

        double total = (units * 10) + otherFees + yearLevelFee;

        if (rdoFull.isSelected()) {
            total = 0;
        } else if (rdoPartial.isSelected()) {
            total = total / 2;
        }
        // Non-Scholar: total stays as computed

        txtTotal.setText(String.valueOf(total));
    }

    // Sets the form back to its default state (same as upon load)
    private void resetForm() {
        txtName.setText("");
        txtUnits.setText("");
        cboYear.setSelectedIndex(0);

        chkLab.setSelected(false);
        chkCouncil.setSelected(false);
        chkRegCard.setSelected(false);
        chkStudentId.setSelected(false);
        chkCatalyst.setSelected(false);
        chkMisc.setSelected(false);

        rdoNon.setSelected(true);
        txtTotal.setText("");
        txtName.requestFocus();
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new ProgrammingTask9().setVisible(true));
    }
}