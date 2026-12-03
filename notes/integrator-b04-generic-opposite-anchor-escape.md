# Integrator — generic opposite-anchor escape for B04 closing resonances

**Status: PROVED boundary reduction. Scalar eighth remains OPEN.**

This upgrades the structural part of B04 checkpoint 14 from one numerical prefix to every prefix. It does **not** by itself prove the final rooted tracker estimate after eliminating the closing companion endpoint.

B04 checkpoint 11 writes every nontrivial closing-edge multiplier resonance, after fixing a three-edge prefix, as one of six exact shape factors
\[
F(\alpha,L)=0,
\qquad
\deg F\le24,
\]
built from
\[
q_1,\ q_3,\ \Pi_{13}
\]
and the closing-edge polynomials
\[
q_4,\ \Pi_{24}.
\]

The raw leading quadratic of one edge is
\[
Q_{\alpha,L}(z)
=
A_2(z-1)^2+3A_1(z-1)+3(\alpha-1),
\]
where
\[
A_1=2\alpha L+\alpha^2-1,\qquad
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1.
\]

## 1. Universal boundary multiplier

At the opposite-chord boundary \(\alpha=0\),
\[
A_1=A_2=-1,
\]
hence
\[
\boxed{
Q_{0,L}(z)=-(z^2+z+1),
}
\]
independently of \(L\).

Let
\[
q_\circ(z)=z^2+z+1.
\]
Thus the monic closing multiplier quadratic satisfies
\[
\boxed{q_4|_{\alpha=0}=q_\circ}
\]
for every closing edge and every prefix.

If \(q_2(z)=z^2-S_2z+P_2\), the pair-product quartic between \(q_2\) and \(q_\circ\) is
\[
\boxed{
\Pi_{2,\circ}(z)
=
z^4+S_2z^3+(S_2^2-P_2)z^2+P_2S_2z+P_2^2.
}
\]
Indeed its roots are the roots of \(q_2\) multiplied by the two primitive cube roots of unity.

Consequently the six checkpoint-11 closing factors have boundary values

\[
\begin{array}{c|c}
F(\alpha,L) & F(0,L)\\ \hline
\operatorname{Res}(q_1,q_4)
&
\operatorname{Res}(q_1,q_\circ)\\
\operatorname{Res}(q_3,q_4)
&
\operatorname{Res}(q_3,q_\circ)\\
\operatorname{Res}(\Pi_{13},q_4)
&
\operatorname{Res}(\Pi_{13},q_\circ)\\
\operatorname{Res}(q_1,\Pi_{24})
&
\operatorname{Res}(q_1,\Pi_{2,\circ})\\
\operatorname{Res}(q_3,\Pi_{24})
&
\operatorname{Res}(q_3,\Pi_{2,\circ})\\
\operatorname{Res}(\Pi_{13},\Pi_{24})
&
\operatorname{Res}(\Pi_{13},\Pi_{2,\circ}).
\end{array}
\]

Every entry is independent of \(L\).  Therefore each boundary value is a
constant determined only by the already-fixed prefix.

## 2. The first two boundary constants are nonzero on the live generic chart

Suppose one edge has monic nontrivial-multiplier quadratic equal to
\[
q_\circ=z^2+z+1.
\]
Since both are monic quadratics, equality of coefficients is necessary.

Expanding \(Q_{\alpha,L}\), equality up to the leading scalar \(A_2\) gives
\[
A_1=A_2=\alpha-1.
\]
The first equality with \(A_1\) yields
\[
\alpha(2L+\alpha-1)=0.
\]
On the nonzero-gap chart \(\alpha\ne0\),
\[
L=\frac{1-\alpha}{2}.
\]
Substituting into \(A_2=\alpha-1\) gives
\[
\frac{\alpha(\alpha-1)(\alpha+1)}4=0.
\]
Hence
\[
\boxed{
q_i=q_\circ
\Longrightarrow
\alpha_i\in\{0,\pm1\}.
}
\]

The live B04/C01 generic sector has already removed:
- \(\alpha=0\) (zero physical companion gap),
- \(\alpha=1\) (identity direction),
- \(\alpha=-1\) (reflection direction).

Therefore
\[
\boxed{
\operatorname{Res}(q_1,q_\circ)\ne0,
\qquad
\operatorname{Res}(q_3,q_\circ)\ne0
}
\]
for every live generic three-edge prefix.

So two of the six possible closing resonances automatically have a nonzero opposite-anchor boundary constant.

## 3. The other four failures are explicit prefix resonances

The only way one of the remaining four factors can have zero boundary constant is one of
\[
\operatorname{Res}(\Pi_{13},q_\circ)=0,
\]
\[
\operatorname{Res}(q_1,\Pi_{2,\circ})=0,
\qquad
\operatorname{Res}(q_3,\Pi_{2,\circ})=0,
\]
\[
\operatorname{Res}(\Pi_{13},\Pi_{2,\circ})=0.
\]

These are **prefix-only** algebraic conditions.  They say that a nontrivial
leading multiplier, or a product of two prefix multipliers, differs from
another prefix multiplier by a primitive cube root.

They are not closing-endpoint conditions and do not depend on the eliminated
root.  Each is an exact bounded-degree resultant in the first three edge
shapes.

Thus the alternate-anchor program has a clean dichotomy:

1. **generic prefix:** every relevant boundary constant is nonzero;
2. **cube-product prefix resonance:** the prefix lies on one of the four
   displayed exact bounded-degree loci.

## 4. Why checkpoint 13's no-go disappears generically

Use the opposite-chord root as in B04 checkpoint 14:
\[
\alpha_C=J/R,\qquad
L_C=(x-J-y)/R.
\]
For a degree-\(d\) shape factor define
\[
F_C(\alpha_C,L_C)
=
\alpha_C^d
F(1/\alpha_C,-L_C/\alpha_C).
\]
After clearing the physical \(R\)-denominator,
\[
K(J,R,y)
=
R^d F_C(J/R,(x-J-y)/R)
=
J^d
F\!\left(
R/J,\,
-\frac{x-J-y}{J}
\right).
\]

Therefore
\[
\boxed{
K(J,0,y)
=
J^d F\!\left(
0,\,
-\frac{x-J-y}{J}
\right).
}
\]

On a generic prefix, §1–§3 give
\[
F(0,L)=c_F\ne0.
\]
Hence
\[
\boxed{
K(J,0,y)=c_FJ^d,
}
\]
which has \(y\)-degree zero.

Checkpoint 13's structural no-go required positive \(y\)-degree at the
zero-gap specialization.  It therefore does not apply on any generic prefix
after the opposite-chord rooting.

The remaining resultant may still contain a legitimate power of the actual
nonzero physical gap \(R\); as in checkpoint 14, such exact \(R\)-content may
be removed.  What remains to be proved uniformly is the final primitive
tracker condition
\[
G_x(J)\nmid H_{\rm prim}(J,0)
\]
and irreducibility/nonverticality.  Those are no longer obstructed by the
automatic degeneration from checkpoint 13.

## 5. Consequence and successor

The nontrivial-multiplier branch is now reduced to two finite tasks:

1. **generic prefixes:** prove the primitive opposite-anchor tracker passes
   the rooted coprimality test uniformly;
2. **four cube-product prefix resonances:** count/avoid the explicit
   bounded-degree prefix loci before choosing the closing edge.

This is strictly smaller than the former six arbitrary closing-curve
problem and explains why checkpoint 14 succeeded on its fully-rainbow test
prefix.

No claim is made here that the four prefix loci are already paid or that the
primitive tracker theorem is uniform in the prefix.
