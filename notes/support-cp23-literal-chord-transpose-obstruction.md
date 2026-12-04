# Literal chord transposition preserves the one-port square, not the CP23 relative word

**Status: exact transposition and genuine original-support no-go. The unrestricted scalar eighth remains OPEN.** This rules out using the existing center-shift Haar variable as the missing outer-contrast Haar variable by transposing the long CP20/CP23 word. It is a different operation from the short-C4 transition re-pairing reciprocity.

## 1. The literal single-chord edge is reciprocal up to genuine vertex gauges

For a good native prime \(q>3\), put \(f(X)=X^3+\kappa X\), \(Q(x,y)=x^2+xy+y^2+\kappa\). On the usual strict live chart for physical chords \(c=(x,y)\), \(d=(a,v)\), set \(j=x-y,\ r=a-v,\ g=f(x)-f(y),\ D=f(a)-f(v)\) and
\[
 F_c(d)=(\zeta_c(d),\nu_c(d)),\quad
 \zeta_c(d)=\frac{r(g-D)}{j-r},\qquad
 \nu_c(d)=\frac{(f(a)-f(x))(jQ(a,v)-rQ(x,y))}
 {g[(a-x)Q(v,y)-(v-y)Q(a,x)]}.
\]
Use the product group \(\mathbf F_q\times\mathbf F_q^\times\), so division means subtracting the first coordinate. The denominator \(B=(a-x)Q(v,y)-(v-y)Q(a,x)\) reverses sign on transpose, and both numerator factors reverse sign. Therefore
\[
 \frac{F_d(c)}{F_c(d)}=(g-D,-g/D). \tag{1}
\]
The strictly live domain of these two edges is the same. With the source factor \((g,g)\), the additive \(\zeta_c(d)+g\) is symmetric, and the multiplicative \(g\nu_c(d)\) is antisymmetric. Hence any **one fixed physical chord per vertex** mixed square holonomy is exactly invariant under transposition of that same four-corner square. No average over residues is required. This remains a valid relation at arbitrary unchanged nonnegative vertex weights.

## 2. Exact original CP23 correction when the records change roles

In the common first-target chart write the two literal source chords of \(R\) as \(c_R,d_R\), sharing their true upper root. The actual CP23 target is \(c_V\) in the leaf \(V\). This is a legitimate aligned subchart of the role-cleaning theorem: all used lex-first targets are tested, neither port is identified with the other, and the two outer records remain independent. Define
\[
 \Delta_v(R)=F_{d_R}(c_V)/F_{c_R}(c_V).
\]
Choose the orientation of the true word
\[
 W(r,t;s,u)
 =\frac{F_{c_r}(c_s)}{F_{c_t}(c_s)}
  \frac{F_{d_t}(c_u)}{F_{d_r}(c_u)} .
\]
Then \(W\) equals the same-chord square holonomy times \(\Delta_u(t)/\Delta_u(r)\). In the genuinely transposed word \(W(s,u;r,t)\) one must use its **own original source roles**, so (1) gives
\[
 \boxed{\frac{W(r,t;s,u)}{W(s,u;r,t)}
 =\frac{\Delta_u(t)}{\Delta_u(r)}
  \frac{\Delta_t(s)}{\Delta_t(u)}.} \tag{2}
\]
Meanwhile the native score coordinates do rotate:
\[
 (\tau,\Omega)\mapsto(-\Omega,-\tau),\qquad
 \tau=C(t)-C(r),\quad \Omega=C(s)-C(u).
\]
Thus rotating the native score coordinates is not the desired intertwining of the **full** word labels. The defect in (2) changes even though neither old weight nor port-eligibility rule is modified. The product of the four original vertex weights is invariant under this role permutation when both words are admissible; this does not change (2).

There is a sharp algebraic nonconstancy test, not just a numerical mismatch. Fix the three other physical records, keep the native upper and lower score of \(s\) fixed, and fix its upper root \(a_s\). On the geometric curve \(f(v_s)+f(w_s)=C_s\) for the two lower roots, the additive component of \(\Delta_t(s)\) has a genuine simple pole at \(w_s=a_s-j_t\), where \(j_t\) is the gap of \(c_t\). Its numerator there is a unit for generic \(a_s\) since \(f(a_s)-f(a_s-j_t)\) is a nonconstant quadratic. The \(c_s=(a_s,v_s)\) denominator has no pole at that point for generic \(C_s\); choose \(f'(v_s)\ne0\) so \(w_s\) is a local parameter. These choices exclude only fixed-degree conditions on the geometric chart. In the pure case generic \(C_s\ne0\) gives the smooth Fermat curve, so the same pole is on the irreducible score fibre. The other factors of (2) do not involve \(s\). Thus the correction is not identically a function of the four **native column scores** (or their \(\tau,\Omega\) combinations) even on the actual pair-score equations. This is not an assertion that a specific arbitrary finite sparse book occupies the geometric fibre densely, nor a prohibition on a correction using additional physical coordinates.

## 3. Exact native regression, including both kinds of defect

The [self-contained regression](../experiments/support_cp23_literal_chord_transpose.js) uses pure cubes, four literal root-private records at \(h=1116297\), \(q=47,\ p=5\), signed q-root/q-score injection and true p-score rows. It checks the live edge identity on 40 signed relative orientations. Both original and transposed words follow the original lex-first rule; each tested pair admits one common exclusive port assignment. The first pair has a nontrivial multiplicative defect:
\[
 W(0,3;2,1)=(19,26),\qquad W(2,1;0,3)=(19,15).
\]
The second pair has a nontrivial additive defect as well:
\[
 W(0,3;1,2)=(6,39),\qquad W(1,2;0,3)=(28,22).
\]
They are neither the same labels nor inverse labels. This is a literal q-side/actual p-row test, not a growing two-root-scale-prime asymptotic fixture.

## 4. Exact interface

The one-port transpose identity can safely be used inside a **literal single-chord** square, or in a two-port cycle if an additional physical theorem controls its companion defect (2). The native \(\tau\) variable cannot be reinterpreted as the missing \(\Omega\) projection of the old synthesized word by vertex-weight symmetry or by a score-only row/column gauge. There is no new positive scalar-to-word comparison in this note.
