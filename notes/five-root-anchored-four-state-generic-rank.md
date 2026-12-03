# Five-root anchored four-state code is generically two-dimensional

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** characteristic-zero projection obstruction.  It rules out automatic algebraic compression of the fixed-carry \((\tau,z)\) code after five-root anchoring.  Scalar eighth remains OPEN.

The padded-composite route has a critical known-scalar modulus
\[
                         m=pq=M^{1-o(1)}
\]
at fixed/subpower amplitude.  Its remaining gap is a short five-root menu for
the cross-pair score shift
\[
                         \tau=C'-C.
\]
The fixed-carry four-state theorem also supplies the product label
\[
                         z=-(A'-A)(B'-B).
\]
A natural hope is that the exact same-level equation \(d=0\), after one
target root is exposed, forces \((\tau,z)\) onto a bounded list of algebraic
curves.  That would reduce the positive code-support loss.

Generically this is false: after fixing the literal five-root prefix,
\((\tau,z)\) is itself a full two-dimensional coordinate system for the two
remaining target degrees of freedom.

## 1. Depressed coordinates and the anchored target surface

Work in integral depressed coordinates
\[
                         f(X)=X^3+\kappa X.
\]
Fix the complete source quartet.  Hence its exact nonzero scalar \(t\) and
its source cross-pair state
\[
                         (C_0,A_0,B_0)
\]
are fixed constants.

For a pair \((u,v)\), use
\[
 C(u,v)=f(u)+f(v),
\qquad
 \Phi(u,v)=f'(u)+f'(v)-2\kappa
          =3(u^2+v^2).                                     \tag{1}
\]

Expose one actual target root \(a\).  Write the target as
\[
                         (a,w;\,b,c),
\]
with exact scalar
\[
 f(a)+f(w)-f(b)-f(c)=t.                                    \tag{2}
\]

The unexposed target has two algebraic degrees of freedom.

Put
\[
                         s=b+c,
\qquad
                         S(w)=f(a)+f(w)-t.                  \tag{3}
\]
On the open set \(s\ne0\), equation (2) determines the lower-pair product
\[
 r=bc
   ={s^3+\kappa s-S(w)\over3s}.                            \tag{4}
\]
Thus \((w,s)\) parametrizes the anchored target surface birationally up to
the bounded ordering of the two lower roots.

## 2. The two four-state coordinates

The target cross-pair score shift is
\[
 \boxed{
 \tau(w)=f(a)+f(w)-C_0.
 }                                                           \tag{5}
\]
The target upper derivative potential is
\[
 A'(w)=3(a^2+w^2).                                         \tag{6}
\]
For the lower pair, (4) gives
\[
\begin{aligned}
 B'(w,s)
 &=3(b^2+c^2)\\
 &=3(s^2-2r)\\
 &=s^2-2\kappa+{2S(w)\over s}.                             \tag{7}
\end{aligned}
\]

Write
\[
 \alpha(w)=A'(w)-A_0,
\qquad
 \beta(w,s)=B'(w,s)-B_0.
\]
The fixed-carry four-state product coordinate is
\[
 \boxed{
 z(w,s)=-\alpha(w)\beta(w,s).
 }                                                           \tag{8}
\]

These are exactly the anchored versions of the repository's
\[
 \tau=C_{e'}-C_e,
\qquad
 z=-(A_{e'}-A_e)(B_{e'}-B_e)
\]
at \(d=t_{e'}-t_e=0\).

## 3. Jacobian

Because \(\tau\) depends only on \(w\),
\[
 {\partial\tau\over\partial w}=f'(w)=3w^2+\kappa,
\qquad
 {\partial\tau\over\partial s}=0.                           \tag{9}
\]
Also
\[
 {\partial B'\over\partial s}
     =2s-{2S(w)\over s^2}
     ={2(s^3-S(w))\over s^2}.                              \tag{10}
\]
Hence
\[
\boxed{
 \det{\partial(\tau,z)\over\partial(w,s)}
 =
 -\,2\,f'(w)\,\alpha(w)\,
 {s^3-S(w)\over s^2}.
}                                                            \tag{11}
\]

The right side is not the zero rational function.

Therefore outside the bounded-degree union
\[
 s=0,
\qquad
 f'(w)=0,
\qquad
 \alpha(w)=0,
\qquad
 s^3=S(w),                                                  \tag{12}
\]
the map
\[
                         (w,s)\longmapsto(\tau,z)           \tag{13}
\]
has full rank two.

Consequently its image is Zariski dense in the \((\tau,z)\)-plane.

## 4. A bounded generic fibre can be seen without Jacobians

The same conclusion has an elementary finite-degree form.

Fix a generic code \((\tau,z)\).

Equation (5) gives
\[
                         f(w)=C_0+\tau-f(a),
\]
so there are at most three algebraic choices for \(w\).

On the regular branch \(\alpha(w)\ne0\), equation (8) fixes \(B'\):
\[
                         B'=B_0-{z\over\alpha(w)}.           \tag{14}
\]
Then (7) gives
\[
 \boxed{
 s^3-(B'+2\kappa)s+2S(w)=0,
 }                                                           \tag{15}
\]
so there are at most three choices for \(s\).

Finally (4) fixes \(bc\), and the quadratic
\[
                         X^2-sX+r=0
\]
has at most two ordered lower-root orientations.

Thus away from the explicit singular branches,
\[
 \boxed{
 \text{one anchored }(\tau,z)\text{ code has }O_P(1)
 \text{ target residue/algebraic lifts}.
 }                                                           \tag{16}
\]

So the four-state code is not carrying a hidden redundant coordinate.
It has exactly the correct dimension to parameterize the remaining anchored
target freedom.

## 5. Consequence: no universal code curve from the same-level equation

Suppose a nonzero bounded-degree polynomial
\[
                         F(\tau,z)
\]
depending only on the fixed source quartet and anchor vanished for every
anchored target satisfying the same exact scalar equation.

Then the image (13) would lie in the plane curve \(F=0\), contradicting
the full-rank Jacobian (11).

Therefore:

\[
\boxed{
\text{same exact scalar + five-root anchoring}
\ \not\Longrightarrow\
\text{a universal bounded-degree relation }F(\tau,z)=0.
}
\tag{17}
\]

This remains true before imposing membership in the actual root set.
Any genuine compression must therefore come from extra arithmetic or
positive-source structure, not formal elimination of the cubic scalar
equation.

## 6. Relation to the fixed-carry \(\ell^2_{\tau,z}\) theorem

The fixed-carry theorem proves a strong squared-mass estimate for
\[
                         H_0(\tau,z),
\]
including the critical composite \(m=pq\) labels from the padded inverse.

It explicitly warns that turning this \(\ell^2\) bound into the positive
same-level \(\ell^1\) reservoir costs the occupied code support.

The present calculation shows that this support loss is structurally real:
on the generic anchored target surface, the code map itself has full
dimension two.

In particular one cannot remove the support factor by claiming that

1. \(d=0\) makes \((\tau,z)\) one-dimensional;
2. \(z\) is algebraically determined by \(\tau\) after the fifth root;
3. the source state \((C_0,A_0,B_0)\) forces a bounded family of code curves.

All three are false generically.

## 7. What remains viable for the padded route

There are still two honest ways to use the four-state estimate.

### A. Positive concentration on a small code set

Prove that the **actual excessive weighted source**, although the ambient
anchored surface is two-dimensional, places a power-dense part of its mass
on \(M^{o(1)}\) code values or on a correspondingly small family of
\(\tau\)-fibres.

This must be a positive/inverse theorem, not an algebraic identity.

### B. Sum anchored fibres without converting to support

Prove a weighted operator inequality which combines the positive same-level
reservoir directly with the \(\ell^2_{\tau,z}\) upper and the
five-root per-\(\tau\) decoder, retaining the original row weights.

This would avoid the pointwise short-menu statement altogether.

The generic rank calculation says that further formal elimination of the
same-level cubic state is not the missing step.
