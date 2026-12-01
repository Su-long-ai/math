# A09 checkpoint — the hard score-row lift is a two-digit polynomial quotient

**Status: PROVED arithmetic interface; direct Chen--Winterhof estimate rejected.**

With least residues
\[
P(x)=r_x+pQ(x),\qquad 0\le r_x<p,
\]
a chord in score row \(g\) has exact lift
\[
\boxed{
k(x,y)=Q(x)-Q(y)+\varepsilon_{xy},
\qquad
\varepsilon_{xy}\in\{0,-1\}.
}
\]

Write
\[
Q(x)=q_0(x)+p q_1(x),\qquad0\le q_0(x)<p.
\]
Then
\[
q_0(x)=q_{P,p,R}(x)
\]
is exactly the Chen--Winterhof polynomial quotient for least residues.

For two chords in the same row, \(t=pK\) with
\[
K=
q_0(x)-q_0(y)-q_0(z)+q_0(w)
+\varepsilon_{xy}-\varepsilon_{zw}
+p[q_1(x)-q_1(y)-q_1(z)+q_1(w)].
\]

Thus the live exact carry is a **two-digit polynomial-quotient energy** plus
a bounded borrow.

Chen--Winterhof's current small-degree additive-character theorem gives only
an \(O(\deg(P)\,p\log p)\) bound for consecutive interval sums.  It is
nontrivial only beyond roughly \(p\log p\), whereas the physical root set is
an arbitrary sparse set of size
\[
n\asymp p^{1/2}.
\]
It also controls only the first digit modulo \(p\).

So the theorem does not directly reduce the endpoint, but it identifies the
correct arithmetic object.

**Next:** higher polynomial quotients / \(p\)-derivations modulo \(p^2\), or
sparse-set energy for polynomial quotients.
