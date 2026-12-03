# A single-port score gauge cuts the same two-outer q fibre, or both gauges remove the quotient

**Proved.** This strengthens [the full-gauge two-outer fibre](support-switched-q-uniform-four-output-two-outer-fibre.md) and uses exactly its live physical formulas (1)–(2). Freeze the two actual lower source roots \(y,v\) and the common q score offset \(u_*\). On the original chart with active score \(e\ne0\), put
\[
              R_1=G/D,\qquad R_2=G_2/D_2 .
\]
These are the two literal single-port reversal ratios, apart from the fixed minus signs in the native theta reversal. On the **old full-state** matrix a character of either is a diagonal unitary gauge. Neither fact authorizes reweighting the true crossed states (see the regression below). The modulus need not be inert if the actual first-port positive norm
\[
                      r_1^2+r_1a+a^2\ne0\pmod q                      \tag{3}
\]
is imposed, where \(a=V-y,\ r_1=A-x\). The inert bank satisfies (3) automatically on the live chart. For split primes the real cleared numerator in (3) is strictly positive on any actual nonzero real port, so only \(O(1)\) root-scale prime choices per actual atom fail it; in a tilted average this is a legitimate pre-bias deletion.

At fixed \(y,v,q,u_*\), the following are uniform live-field upper bounds for the remaining six actual coordinates:
- Given \((H,L_1,Q,R_1)\), at most \(7560\).
- Given \((H,L_1,R_1,R_2)\), at most \(1620\), **without fixing any quotient \(Q\)**.
- If the original actual carry is already assigned, given its residue \(t\bmod q\) and \((H,L_1,R_1)\), at most \(1620\), again without \(Q\).

No ordinary-defect label and no upper-score \(J\) are supplied. These bounds allow \(t\bmod q=0\), even \(t=0\) algebraically, as well as no affine bias and stationary lower anchors. The original active score and live chart still matter. The added one-port additive \(L_1\) is required in each assertion; the paired diagonal frequency alone is not substituted for it. These are upper bounds, not a signed lower.

## 1. One score ratio locks the two first-port scores at once

Keep the earlier notation \(e=G-D=D_2-G_2\), \(r_2=W-u,\ b=B-v\), \(L_2=-H-L_1\). The literal relations are
\[
 G=eR_1/(R_1-1),\quad D=e/(R_1-1),\qquad
 r_1=(1+e/L_1)a,\quad r_2=L_2 b/(L_2-e).
 \tag{4}
\]
Here \(R_1\ne1\) follows from \(e\ne0,D\ne0\), without using \(t\). Suppose a positive-dimensional common fibre contains a live field point, and choose a normalized curve of that fibre through the live chart.

If \(e\) is constant, \(x\) has finitely many values and is constant on this curve. If \(V\) had a pole, \(A/V\) would tend to \(1+e/L_1\) by (4). Since \(f(A)-f(V)=D\) is constant, this ratio must be a cube root of one. It is not one because \(e\ne0\), and either inertness or (3) rules out the other cube roots. Here the ratio is the same constant along a curve through a live actual field point; no extension-field inference about a nonrational constant is used. Thus \(V,B\) are constant, the two raw shifts are constant, and the second active equation with a nonzero shift fixes \(u\) up to at most two values. This cannot be a curve.

If \(e\) varies, go to a pole of \(e\). Formula (4) forces \(x\) of order \(e^{1/3}\). Were \(V\) to have a pole, \(r_1\) would have order \(eV\), strictly larger than those of both \(x\) and \(V\), so \(f(A)-f(V)\) could not have order \(e\). Hence \(V,B\) are finite. The fixed ratio \(R_1\) forces \(A\asymp e^{1/3}\) too, with leading cube different from that of \(x\). Thus \(r_1\asymp e^{1/3}\), \(a\asymp e^{-2/3}\), and \(V\to y\). This is the **only** variable-\(e\) possibility; the separately balanced infinity analysis in the full-gauge proof is not needed.

As before \(r_2\sim-L_2 b/e\), where \(b\) may vanish to arbitrary order but is not identically zero. In the true second equation \(f(W)-f(u)=f(B)-f(v)+e\sim e\), so \(3u^2r_2\sim e\) and \(G_2\) has higher pole order than \(e\); specifically \(b u^2\asymp e^2\). If \(Q\) is prescribed nonzero, the proof of the \(V\to y\) case in the previous note applies word for word: the first theta is \(O(e)\) even if \(f'(y)=0\), the second is \(O(e^{-1})\), and the old scalar quotient factor is \(O(e^{-1})\). Thus \(Q\to0\), contradiction.

If \(R_2\) is instead supplied, the exact relation \(G_2=eR_2/(1-R_2)\) contradicts its higher order (again \(R_2\ne1\) follows from \(e\ne0\)). If the original \(t\bmod q\) is supplied in place of \(R_2\), then \(G_2=t-G\) has order \(e\), the same contradiction.

## 2. Degree counts and the useful cancellation

In the native phase write
\[
 \mathcal B_1=j^2 R_f(A,V)-G(A-V),\qquad
 \mathcal E_1=(A-x)R_f(V,y)-(V-y)R_f(A,x)
\]
and use the corresponding \(\mathcal B_2,\mathcal E_2\) for the second port; let \(k_0=u-v\). Cancelling the two literal score factors \(G_2\) and \(f(W)-f(u)\) on the live chart gives
\[
 Q=\frac{(f(B)-f(v))(f(A)-f(x))\mathcal B_1\mathcal B_2}
          {j k_0 G D_2 \mathcal E_1\mathcal E_2}.
 \tag{5}
\]
Both sides of the cleared \(Q\) equation have degree at most fourteen, not twenty. The fixed \(R_1,R_2\) equations each have degree three. Thus the six isolated-point degree products are \(3\cdot3\cdot5\cdot4\cdot3\cdot14=7560\) with \(Q\), and \(3\cdot3\cdot5\cdot4\cdot3\cdot3=1620\) with \(R_2\) or \(t\). The same cancellation also improves the theoretical bound for the previous full-ratio statement to \(15120\).

As in the previous note, these upper bounds carry arbitrary original complex coefficients, at one fixed offset and on actual root-injective populations. In particular the result using \(R_1,R_2\) does not assume that any existing multiplicative character of \(Q\) may be rebuilt on new weights. It simply bounds the physical fibre independently of \(Q\). The separately paid \(L_1\) is not a diagonal gauge. Also, replacing the old full-state operator by a crossed or coarsened operator does not preserve the row-gauge identities: on the strict \(p=107,q=179\) true two-colour fixture of the previous note, the old \(R_1\) has cross ratio one but its true crossed-state cross ratio is \(28\), a nonsquare at \(q\).

[Exact field regression](../experiments/verify_support_switched_q_single_port_gauge.js) tests the degree-fourteen quotient identity, \(t\bmod q=0\) in live genuine records, inert vs split cases, and all three label groupings. The separate [actual gauge obstruction](../experiments/verify_support_switched_q_label_gauge_obstruction.js) checks the finite physical square. No claim about the unrestricted scalar eighth is made.
