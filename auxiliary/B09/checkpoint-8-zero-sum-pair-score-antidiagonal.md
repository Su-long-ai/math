# B09 checkpoint 8 — exact zero-sum pair-score anti-diagonal

**Status: PROVED local endpoint-energy compression. The global transfer into one A01 shared-root fan remains OPEN.**

This checkpoint sharpens the B09/A02/A09 endpoint-energy comparison by using the exact zero-sum lift already present in the A04 covariance atom. On this branch, the zero-sum relation is stronger than the generic A02 four-coordinate fibre bound and the A09 \(n^{4+o(1)}\) surface-energy bound.

## 1. Exact A04-to-A02 dictionary

Use the A02 rectangle notation from \`notes/a02-arbitrary-level-eight-fibre-transition-code.md\`. For fixed outer pair vertices \(U_0,U_1\) and inner pair vertices \(V_0,V_1\), put
\[
t_+=T(U_0)-T(V_0),\qquad
t_-=T(U_1)-T(V_1),
\]
where \(T((x,y))=P(x)+P(y)\).

B09's opposite-residue tensor atom has the **exact integer** relation
\[
t_++t_-=0,
\]
not merely a congruence modulo \(p\). Consequently
\[
\boxed{
T(V_0)+T(V_1)=T(U_0)+T(U_1)=:C.
}
\tag{1}
\]

The A02 transition code also retains
\[
\beta=T(V_1)-T(V_0).
\]
Thus, on this zero-sum branch, fixing \(C\) and \(\beta\) fixes both inner pair scores:
\[
\boxed{
T(V_0)=\frac{C-\beta}{2},\qquad
T(V_1)=\frac{C+\beta}{2}.
}
\tag{2}
\]
If either right side is not an integer, the fibre is empty.

## 2. Positive cubic two-sum fibre lemma

Let
\[
P(X)=aX^3+bX^2+cX+d\in\mathbb Z[X],\qquad a\ne0,
\]
and let \(A\subset [R,M]\cap\mathbb Z\), with \(R\) large enough (depending only on \(P\)) that
\[
x+\frac{b}{3a}>0\qquad(x\in A).
\]
For
\[
\nu(m)=\#\{(x,y)\in A^2:P(x)+P(y)=m\},
\]
one has uniformly over all attained \(m\)
\[
\boxed{\|\nu\|_\infty\ll_{P,\varepsilon}M^\varepsilon.}
\tag{3}
\]

### Proof

Write \(s=x+y\), \(q=xy\). Then
\[
P(x)+P(y)
=a s^3+b s^2+c s+2d-(3as+2b)q.
\]
For an attained value \(m\), set
\[
L=3as+2b,\qquad
F_m(s)=a s^3+b s^2+c s+2d-m.
\]
The equation is \(Lq=F_m(s)\). Polynomial division by \(L\) gives
\[
F_m(s)=LQ(s)+2P\!\left(-\frac b{3a}\right)-m,
\]
where
\[
Q(s)=\frac{s^2}{3}+\frac{b\,s}{9a}
+\frac{c}{3a}-\frac{2b^2}{27a^2}.
\]
Since \(27a^2Q(s)\in\mathbb Z\) for integer \(s\), every solution satisfies
\[
\boxed{
L\mid
R_P(m):=
4b^3-18abc+54a^2d-27a^2m.
}
\tag{4}
\]

If \(R_P(m)\ne0\), there are at most \(2\tau(|R_P(m)|)\) possible signed values of \(L\), hence at most that many \(s\); for each \(s\), \(q\) is fixed and \(X^2-sX+q=0\) has at most two ordered solutions. Since \(|m|\ll_P M^3\) on the physical range, this is \(M^{o(1)}\).

If \(R_P(m)=0\), depress the cubic by \(u=x+b/(3a)\), \(v=y+b/(3a)\). The exceptional equation becomes
\[
(u+v)\bigl(a(u^2-uv+v^2)+\kappa\bigr)=0
\]
for a fixed \(\kappa=\kappa(P)\). The first factor is nonzero because \(u,v>0\). The second fixes a positive-definite binary quadratic form:
\[
(3ax+b)^2-(3ax+b)(3ay+b)+(3ay+b)^2
=3b^2-9ac.
\]
It has \(O_P(1)\) integer solutions. This proves (3), including the exceptional level.

For the depressed cubic used in the main normalization, \(P(u)=u^3+\kappa u\), the same argument is the simpler identity
\[
P(x)+P(y)=(x+y)(x^2-xy+y^2+\kappa).
\]

## 3. The whole opposite-score anti-diagonal has only \(n^{2+o(1)}\) pairs

For fixed \(C\), the number of ordered inner pair-pairs satisfying (1) is
\[
\begin{aligned}
\#\{(V_0,V_1)\in(A^2)^2:T(V_0)+T(V_1)=C\}
&=\sum_m \nu(m)\nu(C-m)\\
&\le \|\nu\|_\infty\sum_m\nu(C-m)\\
&\le M^{o(1)}n^2.
\end{aligned}
\]
Therefore
\[
\boxed{
\#\mathcal R_C\le n^{2+o(1)}.
}
\tag{5}
\]

Moreover, fixing the A02 coordinate \(\beta\) and (1) gives (2), so each exact \((C,\beta)\) fibre has only \(M^{o(1)}\) physical pair-pairs. The other A02 coordinates \(b,\Delta_\square R,W_\square\) can only thin this fibre further. This is stronger on the B09 zero-sum branch than the generic eight-to-one A02 theorem.

## 4. Bessel endpoint energies on the zero-sum slice

For a fixed outer pair \(U_0,U_1\), let \(\mathcal P_C\subseteq\mathcal R_C\) be any B09 slice, including all physical-root, row, conic, and phase restrictions. Write
\[
A_{U}= \mathsf B_\theta(U_0)\mathsf B_\theta(U_1),\qquad
B_V(V_0,V_1)=\mathsf B_\theta(V_0)\mathsf B_\theta(V_1).
\]
With the existing normalization \(\|\mathsf B_\theta\|_\infty\le1\), (5) gives
\[
\boxed{
E_{\rm out}(\mathcal P_C)
:=\sum_{\mathcal P_C}|A_U|^2
\le n^{2+o(1)},
}
\tag{6}
\]
and
\[
\boxed{
E_{\rm in}(\mathcal P_C)
:=\sum_{\mathcal P_C}|B_V(V_0,V_1)|^2
\le n^{2+o(1)}.
}
\tag{7}
\]
Consequently the no-loss Bessel estimate from the preceding checkpoint gives
\[
\boxed{
|\mathcal S(\mathcal P_C)|\le n^{2+o(1)}.
}
\tag{8}
\]

The original row factor is **not** absorbed:
\[
|\mathcal S_{g,h}(\mathcal P_C)|
\le
\frac{n^{2+o(1)}}{N_gN_h}.
\tag{9}
\]
It must remain attached when the slices are summed.

This improves the \(n^{4+o(1)}\) endpoint scale obtained by applying A09's weighted surface energy alone. A09 remains useful for unrestricted transition families, but on B09's opposite-lift branch the exact score anti-diagonal is the sharper restriction.

## 5. The exact shared-root vector exposed by the anti-diagonal

On a fixed A01 common-neighbor fan \(\mathcal N\) of size \(n^{2-o(1)}\), fix the outer-score sum \(C\) and define, for arbitrary complex coefficients \(c(V,V')\),
\[
b_V
=
\sum_{\substack{V'\in\mathcal N\\T(V')=C-T(V)}}c(V,V').
\tag{10}
\]
If \(|c(V,V')|\le n^{o(1)}\), then (3) gives
\[
|b_V|\le n^{o(1)},\qquad
\sum_{V\in\mathcal N}|b_V|^2\le n^{2+o(1)}.
\tag{11}
\]
The vector is allowed to retain the full B09 conic phase, exact lift, and physical coefficient; no positivity assumption is needed.

A01's proved one-anchor prime-color inequality therefore yields, for any one of the three outer anchors \(U_i\),
\[
\boxed{
\sum_p
\left|
\sum_{\substack{V\in\mathcal N\\p_i(V)=p}}b_V
\right|^2
\le n^{3+o(1)}.
}
\tag{12}
\]
This is exactly the \(n^3\) endpoint scale needed before the outer \(n^{-4}\) normalization.

**Important distinction:** the auxiliary color \(p_i(V)\) is A01's first prime on the edge \((U_i,V)\). It is not automatically the B09 modulus \(p\) of the opposite-residue conic. Equation (12) becomes a bound for the original covariance only after the global same-\((p,t)\) reservoir is transferred into these shared-root class-sums while retaining \(1/(N_gN_h)\). That global transfer is still OPEN.

## 6. What this closes and what remains

Closed here:

1. The exact zero-sum lift forces an integer pair-score anti-diagonal.
2. Positive cubic pair-score fibres are divisor-sized, including the unique exceptional depressed level.
3. The entire inner pair-pair support on one fixed outer pair is \(n^{2+o(1)}\), and fixing \(\beta\) reduces a code fibre to \(M^{o(1)}\).
4. Both Bessel endpoint energies on that slice are \(n^{2+o(1)}\), with no loss from the 24-state conic code or the eight-to-one A02 code.
5. The anti-diagonal naturally produces the arbitrary complex shared-root vector required by A01's \(n\)-saving prime-color inequality.

Still open:

- transfer a power-scale portion of the global row-normalized covariance to one or a controlled sum of these shared-root vectors;
- prove that the A01 prime-color class-sums, rather than merely the uncolored \(\ell^2\) endpoint, are what the original covariance supplies;
- preserve the exact \(1/(N_gN_h)\) weights and distinguish the B09 conic modulus from A01's three first-prime colors.

The next step is therefore no longer another point-conic theorem. It is the explicit global linearization of the zero-sum anti-diagonal into the A01 shared-root prime-color operator.
