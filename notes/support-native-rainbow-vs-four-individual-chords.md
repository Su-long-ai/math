# Native rainbow traces do not directly recouple to four individual chords on a fixed cubic curve

**Proved scope.** The [private switched-prime trace](support-native-target-voltage-rainbow-transverse-trace.md) and the individually marked four-single-chord carrier are different physical objects. No universal change of pairing on the trace's sixteen physical roots can turn its four marked edge scores into four endpoint-disjoint, exactly cancelling individual chords on one preassigned \(E_b\). In particular, the old edge is a difference of *binary* scores, not a disguised individual chord. This does not refute a new positive extraction of an individual-chord carrier, or a genuinely joint upper estimate for the old trace.

## 1. The four old edges, with their original weights

Write \(P(X)=X^3+\kappa X\) and \(R_i=(x_i,u_i;y_i,v_i)\). Put
\[
 J_i=P(x_i)+P(u_i),\qquad J_i^-=P(y_i)+P(v_i),\qquad J_i-J_i^-=t\ne0 .
\]
The fixed first prime divides \(t\). The four different, real \(q_e\)'s on the oriented edges
\[
 (0,1),\ (2,1),\ (2,3),\ (0,3)
\]
divide the corresponding nonzero \(h_{is}=J_i-J_s=J_i^--J_s^-\). All sixteen roots are distinct. The old exact alternating identity \(h_{01}-h_{21}+h_{23}-h_{03}=0\) is the telescoping of vertex scores. This \(h\) is distinct from the directed, rational phase \(H\) in the literal small-modulus weighted trace.

For an edge \(is\), the four individual crossing chords have scores
\[
 \gamma_x=P(x_i)-P(x_s),\quad \gamma_u=P(u_i)-P(u_s),\quad
 \gamma_y=P(y_i)-P(y_s),\quad \gamma_v=P(v_i)-P(v_s).
\]
The identities on one old edge are exactly \(\gamma_x+\gamma_u=\gamma_y+\gamma_v=h_{is}\). Thus at its genuine old \(q_e\) there are two independent a priori residue pairs \((a,-a)\) and \((c,-c)\); the old mark does not specify either \(a\) or \(c\), does not set \(a=\pm c\), and does not replace the binary edge by a fixed individual value. Same-slot choices around all four edges telescope in scores and in ordinary displacements, but use only four distinct endpoints, each twice.

For completeness, consider the exact linear score implications before choosing special points. A linear combination of the 16 slot scores which vanishes for all abstract scores subject to the common \(t\) relations has, on each whole record, coefficients \(\lambda_i(1,1,-1,-1)\) with \(\sum_i\lambda_i=0\). Indeed the constraint space is the kernel of the three independent differences of the four record-level functionals, so its annihilator is their span. The even-cycle equation adds no constraint: it vanishes already as a formal linear combination of \(J_i\). Hence the only forced balanced equality with eight distinct slots and coefficients \(\pm1\) uses exactly two entire records, with opposite orientations. Four endpoint-disjoint chords crossing the four indicated edges necessarily use two different slots at each vertex; their score sum is not in that annihilator. The conclusion for real cubic roots is backed by the integer example in §4, rather than treating abstract scores as real inputs.

Contracting to two entire records on one old edge gives a legitimate four-chord scalar identity with eight private roots. It retains that edge's two local opposite residues but discards the other three transverse marks. Also, in a trace term the underlying old amplitude weight is the product of four vertex weights, multiplied by its actual four signed phase factors. A single-octuple count is not that trace; to collapse an edge or select one physical slot requires a multiplicity/weight comparison which the above algebra does not provide.

## 2. The two genus-one carriers are not interchangeable

For one actual chord \((a,c)\) with \(\gamma=P(a)-P(c)\equiv \sigma b\bmod q\), set \(d=\sigma(a-c)\), \(s=a+c\), and assume \(bd\ne0\) in the field. Then
\[
 {4b\over d}=d^2+3s^2+4\kappa,\qquad
 X={12b\over d},\quad Y={36bs\over d},\qquad
 E_b:Y^2=X^3-12\kappa X^2-432b^2.
\]
Here \(q>3\). Smoothness is additional: for \(b\ne0\), the remaining exclusion is \(27b^2=-16\kappa^3\), by comparing the cubic on the right to its derivative at \(X=8\kappa\). Large point order is a further input, not an old chart property.

For the native binary edge \((x_i,u_i;x_s,u_s)\), let \(L=x_i+u_i-x_s-u_s\), \(U=x_i^2+u_i^2-x_s^2-u_s^2\), \(V=x_i^3+u_i^3-x_s^3-u_s^3\) and
\[
 K=(x_i-x_s)(x_i-u_s)(u_i-x_s)(u_i-u_s).
\]
The four-root identity \(12K=L^4+3U^2-4LV\), together with \(h_{is}=V+\kappa L\), gives the actual quartic
\[
 (3U)^2=-3L^4-12\kappa L^2+12h_{is}L+36K.
\]
The old marked edge has \(q_e\mid h_{is}\) and \(K\not\equiv0\bmod q_e\) by signed root separation. Treating \(h_{is}\) itself as a single \(\pm b\) therefore gives \(b\equiv0\bmod q_e\), which is singular on \(E_b\). For pure cubes the old marked quartic, by contrast, is smooth: the polynomial \(-3L^4+36K\) has no repeated root when \(K\ne0\) in characteristic \(>3\). Padding an individual chord with an exactly canceled common root would give \(K=0\); that does not recover any of the four private actual slots in the old marked edge. Introducing a synthetic root of a modular cube is also not a physical operation on \(A\).

## 3. Per-term CRT and ordinary displacement

If one chooses one slot chord on every edge and allows \(b\) to vary with the entire term, CRT does give a unique label modulo \(\prod_e q_e\) for any prescribed signs. It uses the four actually chosen slot scores modulo the four primes; it need not be constant even with \(p,t,(q_e)_e\) fixed. Retaining a disjoint sum over these labels can preserve raw mass, but applying a **fixed** \(b\) estimate to each slice then requires a proved weighted summation. The CRT label's ambient range has size \(\prod_e q_e\), not a subpower-size covering; no assertion is made that the full range is attained. In addition this CRT step does not repair the absence of the exact cancellation or guaranteed large orders.

In a genuine numerator on one contracted edge the least ordinary data one can retain without adding hypotheses is
\[
 L_i-L_s,\qquad L_i=x_i+u_i-y_i-v_i .
\]
Nothing in the old prime conditions forces this to be short. A pure-cubic fixture below gives all four differences nonzero. Multiplying all roots by a positive integer \(\lambda\) coprime to the original marked primes preserves all prime divisibility/exclusions, signed root and score injections, and homogeneous live charts. The exact \(t\), binary scores and edge carries scale by \(\lambda^3\); these ordinary differences scale by \(\lambda\). This disproves a height-free, unconditioned shortness implication at fixed root-set cardinality. It does not disprove a separate shortness extraction under the full quantitative hypotheses (in particular this scaling grows the height and changes \(t\)); a bound assuming \(|d|\lesssim n\) on a new individual-chord carrier may still be valid.

## 4. Reproducible actual fixtures

Run [the dependency-free regression](../experiments/check_support_rainbow_vs_single_chord_common_curve.js) with Node. For \(P=X^3-X\), set
\[
 R(s)=(s+100,\,10s-1;\,10s+1,\,s-100).
\]
Expansion gives \(t=1999800\) identically in \(s\). With \(s=(102,117,129,236)\), \(p=101\), the four old marks are \(q=(79,83,503,433)\) and
\[
 h=(-541395690,545981304,-11011776600,-12099153594).
\]
The regression checks all sixteen actual endpoints, signed privacy in roots and scores at \(p\), and per-edge signed privacy and live original/recut ports at each of \(p,q_e\). No \(h_e\) is the score of an actual individual chord using any two of those sixteen roots. The \(12^4=20736\) distinct-slot rainbow choices give no four-chord exact cancellation. Exhaustively checking all unordered four-vs-four sums with eight different actual endpoints finds exactly six relations, one for each choice of two whole records. The first-slot choices have exact cancellation but share all four repeated endpoints as predicted.

The same \(p,t,q\) and all relevant live tests hold for \(s=(1487024,134245,129,236)\). With the same first-slot choice and signs \((+,-,+,-)\), the least positive CRT \(b\) changes from \(1044066191\) to \(519823998\). With \(s=(3008185,117,129,15850772)\), the same old data produce CRT \(b=658180184\); at the fourth old prime \(433\), its square is that of \(167\) and \(27\cdot167^2\equiv16\bmod433\). Thus this induced curve is singular even though the old physical \(q\) charts are all live. These examples concern the literal fixed first-slot projection, not every imaginable nonlinear projection.

For \(P=X^3\), the four rows
\[
 (6,410;126,130),\ (27,437;174,238),\
 (50,462;4,324),\ (54,648;406,520)
\]
are globally private and satisfy the same exact \(t=64723840\) with \(p=4397\) and \(q=(6737,11777,5413,4297)\). All the stated modular privacy/live tests hold; their four ordinary defects on the listed edges are \((108,132,408,384)\). This fixed-polynomial example verifies the scaling obstruction in §3.

**Remaining interface.** For a fixed global \(b\), a same-weight upper requires either a new positive supplier for genuinely independent chord marks and short ordinary displacement, or an estimate for the four binary edges which does not first contract them. The displayed finite fixtures and linear annihilator do not bound the number of full trace terms, and do not close the scalar eighth moment.
