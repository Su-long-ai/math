# B04 checkpoint 10 — exact all-unity branch is an additive path voltage

**Status: PROVED exact reduction and bounded closing multiplicity.**  
The extra \(\mu=1\) branch created by the characteristic-zero cubic lift has a simple additive invariant on any alternating physical path. On a closed even cycle its first exact-lift coefficient is the corresponding path voltage. Vanishing of this coefficient fixes the ordinary A05 defect \(h\) of the closing edge uniquely; for a fixed closing graph pair there are then at most two physical companion pairs.

This removes the all-\(\mu=1\) branch from the list of algebraically complicated C4 exceptions. The remaining difficult identity-component mechanism is the **nontrivial leading-multiplier resonance**, i.e. extra common roots of the degree-nine pair-product polynomials from checkpoint 09.

## 1. Native edge voltage

Let
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]
and let a native physical edge be
\[
e=(D,C,A,B)
\]
at one fixed exact nonzero level
\[
P(A)-P(B)-P(C)+P(D)=t\ne0.
\]
Put
\[
r=C-D,\qquad
j=A-B,\qquad
h=j-r=D-C-B+A.
\]
On the generic B04 chart \(rjh\ne0\), the shape ratio is
\[
\alpha=\frac{j}{r},\qquad
\frac1{\alpha-1}=\frac r h.
\tag{1}
\]

Checkpoint 09's exact cubic switch relation has an extra leading branch
\[
\mu=1.
\]
On this branch the native map has
\[
W'=W+\frac{\delta_e}{W^2}+O(W^{-3}),
\qquad
\delta_e=\frac{9a^2t}{\alpha-1}
=9a^2t\frac r h.
\tag{2}
\]
Traversing the same native edge backwards uses the inverse branch and changes the sign of this coefficient.

For an oriented traversal of the native edge define
\[
\boxed{
\mathcal V(e^{\varepsilon})
=\varepsilon\frac r h,
\qquad
\varepsilon=
\begin{cases}
+1,&D\to C,\\
-1,&C\to D.
\end{cases}}
\tag{3}
\]
This is an exact rational label attached to the physical edge and its traversal orientation.

## 2. Additivity on paths and exact cycle coefficient

For an oriented path \(\mathcal P=(e_1^{\varepsilon_1},\ldots,e_m^{\varepsilon_m})\), set
\[
\mathcal V(\mathcal P)
=\sum_{i=1}^m\varepsilon_i\frac{r_i}{h_i}.
\tag{4}
\]
Composition of the all-unity branches gives
\[
\boxed{
W_{\rm out}
=
W_{\rm in}
+
\frac{9a^2t\,\mathcal V(\mathcal P)}
     {W_{\rm in}^2}
+O(W_{\rm in}^{-3}).
}
\tag{5}
\]
Thus \(\mathcal V\) is additive under concatenation and changes sign under path reversal.

If two oriented paths \(\mathcal P,\mathcal Q\) have the same initial and terminal graph vertices, the closed traversal
\[
\mathcal C=\mathcal P\cdot\mathcal Q^{-1}
\]
has
\[
\boxed{
\mathcal V(\mathcal C)
=\mathcal V(\mathcal P)-\mathcal V(\mathcal Q).
}
\tag{6}
\]
Hence the all-\(\mu=1\) branch can be identity only if the two common-boundary paths have the same exact rational voltage. This is the direct theta/common-boundary formulation suggested by the current main-agent frontier.

There is also the ordinary graph closure identity
\[
\sum_i\varepsilon_i r_i=0
\tag{7}
\]
on every closed physical cycle. Equation (4) is therefore a genuinely **weighted** closure:
\[
\mathcal V(\mathcal C)
=\sum_i\varepsilon_i r_i
\left(\frac1{h_i}-\frac1{h_*}\right)
\]
for any fixed nonzero reference \(h_*\). It is not the carry coboundary.

## 3. Vanishing voltage uniquely fixes the closing ordinary defect

Fix an oriented closed cycle length and fix the first \(m-1\) native records. The graph endpoints of the closing edge are then fixed, so its
\[
r_m=C_m-D_m\ne0
\]
is fixed as well. Write
\[
S=\sum_{i<m}\varepsilon_i\frac{r_i}{h_i}.
\]
The condition that the all-unity coefficient vanish is
\[
S+\varepsilon_m\frac{r_m}{h_m}=0.
\tag{8}
\]

- If \(S=0\), (8) is impossible because \(r_mh_m\ne0\).
- If \(S\ne0\), then
  \[
  \boxed{
  h_m=-\frac{\varepsilon_m r_m}{S}.
  }
  \tag{9}
  \]
  Thus the closing A05 ordinary defect is uniquely prescribed as a rational number. If (9) is not an integer, there is no physical closing record in this branch.

When (9) is integral, put
\[
j_m=A_m-B_m=r_m+h_m.
\]
Four-distinctness and the generic chart give \(j_m\ne0\). The exact level fixes
\[
P(A_m)-P(B_m)
=t+P(C_m)-P(D_m)=:L_m.
\tag{10}
\]
Writing \(A_m=B_m+j_m\),
\[
P(B_m+j_m)-P(B_m)
=
3aj_m B_m^2
+(3aj_m^2+2bj_m)B_m
+(aj_m^3+bj_m^2+cj_m).
\tag{11}
\]
This is a genuine quadratic in \(B_m\). Therefore:

\[
\boxed{
\text{For fixed first }m-1\text{ edges and fixed closing graph pair,}
\quad
\#\{\text{all-unity zero-voltage closing records}\}\le2.
}
\tag{12}
\]

No integer-resultant tracker is required for this branch.

## 4. Exact regressions on the existing C4 controls

For checkpoint 07,
\[
(r_i,h_i)=(20,-29),(24,-17),(8,-11),(4,-23)
\]
and the traversal is inverse/native/inverse/native. Hence
\[
\mathcal V(\mathcal C)
=
-\frac{20}{-29}
+\frac{24}{-17}
-\frac{8}{-11}
+\frac{4}{-23}
=
-\frac{21048}{124729}.
\]
With \(t=-34228\),
\[
9t\,\mathcal V(\mathcal C)
=
\frac{6483878496}{124729},
\]
exactly checkpoint 09's alternating \(W^{-2}\) coefficient.

More strongly, fixing the first three records gives
\[
S=\frac{28}{5423},\qquad
h_4^*=-\frac{4}{S}=-\frac{5423}{7},
\]
which is nonintegral. Thus the actual closing graph pair admits **no** all-unity zero-voltage physical record.

The two checkpoint-06 C4 controls behave the same way. Their exceptional closing defects are
\[
-\frac{1463}{529},
\qquad
-\frac{193325}{6139},
\]
again nonintegral.

The standard-library regression
\[
\texttt{python auxiliary/B04/experiments/b04\_all\_unity\_path\_voltage.py}
\]
checks the exact graph closure, rational voltages, checkpoint-09 coefficient, and all three nonintegral closing-defect obstructions.

## 5. Consequence for the B04 exceptional-locus program

Checkpoint 09 left two exact characteristic-zero identity mechanisms:

1. an extra common root of the two degree-nine pair-product polynomials, corresponding to a nontrivial leading-multiplier resonance;
2. the all-\(\mu=1\) branch with vanishing alternating \(W^{-2}\) coefficient.

Mechanism 2 is now reduced to the explicit additive voltage (4) and has bounded closing multiplicity (12). It no longer needs a general rooted integer tracker.

The live algebraic target is therefore mechanism 1. Pull the **extra** common-root condition
\[
\gcd(\widehat\Pi_{13},\widehat\Pi_{24})\ne z-1
\]
back to the actual integer gap/turn variables, factor it, and test its components against B03's four-coordinate code and the rooted tracker hypotheses.

For the short-theta route, (6) gives a cleaner intermediate objective: produce several genuine common-boundary paths with distinct exact voltages \(\mathcal V\). Any pair then has a nonzero all-unity exact-lift coefficient. This does not yet control nontrivial multiplier branches, and it does not claim a positive-proportion cycle theorem or scalar-eighth closure.
