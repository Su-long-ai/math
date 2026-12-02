# Non-pure rational bisections: pole rigidity and a sharp three-place obstruction

This is a companion to [the non-pure pencil section classification](support-nonpure-cubic-pencil-sections.md). It identifies the entire two-sheeted, at-most-two-place stratum of that pencil; it neither excludes arbitrary two-sheeted covers nor bounds an unbounded union of multipole curves.

Let \(f(V)=V^3+\kappa V\) with \(\kappa\ne0\), let \(h(z)=f(z)+k\) be irreducible over \(\mathbb Q\), and assume \(S:f(X)+f(Y)=h(z)\) has the smooth projective compactification used in the previous note. In particular \(k\ne0\). Consider a geometrically integral rational curve \(C/\mathbb Q\) on \(S\) with \([\mathbb Q(C):\mathbb Q(z)]=2\). A *joint place* is a point of its normalization over \(\overline{\mathbb Q}\) at which at least one of \(X,Y,z\) has a pole. This is exactly a geometric place over the physical projective boundary.

**Proposition.** If \(C\) has at most two joint places, then \(s=X+Y\) is a nonzero rational constant. For some \(r\in\mathbb Q^\times\) and \(e=s/2\),
\[
 \kappa=-3r^2,\qquad k=2f(e)+2r^3,\qquad
 (X-Y)^2=\frac{2}{3e}(z+2r)(z-r)^2.
\]
In particular \(C\) is the constant-sum rational plane cubic, with exactly one joint place, not two. Conversely these equations produce the indicated geometrically integral rational bisection whenever \(e\ne0\) and the hypotheses on the pencil hold.

## 1. Trace gives an exact square class

The involution \(\sigma\) of the quadratic extension sends its actual affine point \(P=(X,Y)\) on \(E:f(X)+f(Y)=h(z)\) to another affine point. Its trace is rational over \(\mathbb Q(z)\), so \(P+\sigma P=0\) by the previous theorem. The group negation is \(X\leftrightarrow Y\): the line \(X+Y=sW\) contains the flex \(O=[1:-1:0]\) and exchanges the two other intersection points. This is the chord rule for the chosen elliptic origin. Hence
\[
 s=X+Y\in\mathbb Q(z),\quad
 D=(X-Y)^2=\frac{4h(z)-s^3-4\kappa s}{3s},
 \quad
 \mathbb Q(C)=\mathbb Q(z)(\sqrt D).
\]
Here \(s\ne0\) since \(f\) is odd and \(h\not\equiv0\). The extension is not a constant-field extension since \(C\) is geometrically integral. In particular it is still quadratic over \(\overline{\mathbb Q}(z)\). Over this algebraically closed constant field a base place is ramified precisely when its valuation on \(D\) is odd; an unramified place has two distinct points above it. This follows directly by writing \(D=t^m\) times a unit and taking a square root of the unit in the formal local ring.

If \(s\) has a finite pole of order \(a>0\), the unique dominant term of \(D\) there is \(-s^2/3\), so the valuation is \(-2a\). The place splits geometrically, and at both points above it at least one of \(X,Y\) has a pole, since their sum does. There is also a point over \(z=\infty\), for at least three joint places. Therefore \(s\in\mathbb Q[z]\).

## 2. Two points over \(z=\infty\)

Both points are already joint places. Consequently \(X,Y\) have no pole over a finite \(z\), so \(D\in\mathbb Q[z]\). The exact identity in §1 shows \(s\mid h\) in \(\mathbb Q[z]\). If \(s\) is constant, \(D\) has degree three and \(\infty\) is ramified, contradicting this case. Otherwise \(s=c h\), \(c\in\mathbb Q^\times\), by irreducibility. Then
\[
 D=-\frac{c^2}3(h^2-A),\qquad
 A=\frac{4/c-4\kappa}{c^2}.
\]
When \(A=0\), \(D\) is a constant times a square, inconsistent with geometric integrality of the bisection. When \(A\ne0\), the two cubics \(h-\sqrt A\), \(h+\sqrt A\) are coprime. The only critical values of \(h\) are \(k\pm a\), with \(u^2=-\kappa/3\), \(a=f(u)\ne0\). Both \(+\sqrt A\) and \(-\sqrt A\) cannot be critical values because \(k\ne0\). Thus at least one of the two cubics has three simple roots; the other has at least one simple root since \(\kappa\ne0\) permits at most one double factor, and no triple factor. The quadratic cover has at least four branch places. Riemann–Hurwitz gives genus at least one, contradicting geometric rationality.

## 3. One point over \(z=\infty\)

The point is ramified, so \(D\)'s valuation at \(\infty\) is odd. If \(\deg s\ge2\), the dominant term at \(\infty\) is again \(-s^2/3\), of even order. If \(\deg s=1\), with leading coefficient \(c\in\mathbb Q^\times\), the coefficient of \(z^2\) in \(D\) is \((4/c-c^2)/3\), nonzero because \(4\) is not a rational cube. Both cases are impossible. Hence \(s=2e\in\mathbb Q^\times\) is constant and both \(X,Y\) are automatically regular over every finite \(z\).

The squarefree part of \(D\) must have just one finite geometric branch point for genus zero. Because \(D\) is a cubic, its only possibility is a double root \(r\), with one simple root (a triple root is excluded by \(\kappa\ne0\)). The double root is rational: it is the sole multiple root of a rational polynomial. Then \(f'(r)=0\), \(\kappa=-3r^2\), and \(h(r)=2f(e)\), giving \(k=2f(e)+2r^3\). Since the cubic is depressed, the other root is \(-2r\), proving the formula. Put \(t=(X-Y)/(z-r)\). The explicit polynomial parametrization is
\[
 z=\tfrac{3e}{2}t^2-2r,\qquad
 X=e+\tfrac12 t(z-r),\qquad Y=e-\tfrac12 t(z-r).
\]
It is birational onto the indicated plane curve and has degree three. This also proves the converse.

## 4. The number of joint places controls the degree, without a degree hypothesis

Here is a useful bound beyond two places. For any degree-two projection from a geometrically rational \(C\) as above with \(J\) joint places,
\[
                          \deg(C)\le 10J+58.                       \tag{1}
\]
The constant-\(s\) case has degree three by the previous argument (which used only rationality after establishing \(s\) is constant). For nonconstant \(s=A/B\in\mathbb Q(z)\), take \(A,B\) relatively prime, \(a=\deg A\), \(b=\deg B\), and let \(m\) be the number of finite geometric zero and pole places of \(s\), without multiplicity. Any finite pole of \(s\) gives two joint places by §1. Any zero of \(s\) at which \(h\ne0\) gives a pole of \(D\), hence at least one joint place. Thus \(m\le J+3\), the three exceptions being the roots of \(h\).

Let \(K\) be the monic squarefree polynomial of those \(m\) finite zeros and poles, and let \(L=K s'/s\in\mathbb Q[z]\), of degree at most \(m-1\). The order of a zero or pole of \(s\) is an integer, so this follows directly by logarithmic differentiation of its factors. Also \(L\ne0\). Set
\[
 N=4h-s^3-4\kappa s,\qquad
 U=3hL-h'K,\qquad V=2\kappa L .
\]
The following exact identity is the key use of the non-pure coefficient:
\[
 U-Vs=(3NL-N'K)/4 .
\]
The polynomial \(E=U^3+4\kappa UV^2-4hV^3\) has degree at most \(3m+6\) and is nonzero. Indeed otherwise the rational function \(U/V\) would solve \(w^3+4\kappa w=4h\). It could have no finite pole, hence must be a polynomial; degree comparison forces it to be linear with rational leading coefficient whose cube is \(4\), impossible.

At any finite zero of \(N\) of order \(q\), \(s\) is regular, since a pole of \(s\) would be a pole of \(N\). The displayed identity shows \(U-Vs\) vanishes to order at least \(q-1\). Subtracting \(V^3(s^3+4\kappa s-4h)=-V^3N\) from \(E\) proves that \(E\) has order at least \(q-1\) at that point. In particular the sum of multiplicities of the finite zeros of \(N\) having \(q\ge2\) is at most \(2\deg E\). A simple zero at which \(s\ne0\) is a branch point of \(D=N/(3s)\); there are at most two for a geometrically rational quadratic cover, by Riemann–Hurwitz. A simple zero of \(N\) where \(s=0\) must be one of the three roots of \(h\). Therefore the finite zeros of \(N\) counted with multiplicity total at most \(2\deg E+5\le6m+17\).

At each of the finite poles of \(s\), the pole order of \(N\) is precisely triple that of \(s\). At infinity its pole order is \(3\max(a-b,1)\): the only possible equal leading degrees require \(a-b=1\), when cancellation would require the rational leading coefficient of \(s\) to cube to \(4\), again impossible. As \(N\) has no zero at infinity, the degrees of its zero and pole divisors show
\[
   3b+3\max(a-b,1)\le 6m+17,\qquad
   d:=\max(a,b+1)\le2m+5\le2J+11.
\]

For completeness the projective degree of the image is the degree of the joint pole divisor of \(z,X,Y\): it is the pullback of the physical hyperplane \(W=0\) by the normalization map. Over a finite pole of \(s\), each of the two lifted places has the same joint pole order as \(s\) at the base place (the valuations of \(s\) and \(\sqrt D\) agree). These contribute \(2b\) in total. Over a finite zero of \(s\), the summed poles of \(\sqrt D\) have degree at most the zero's base order; these contribute at most \(a\). There are no other finite poles. Write \(u=a-b\). At \(z=\infty\) the summed joint order is at most \(\max(2,2u,3-u)\), by pulling back the orders of \(z,s,D\) and halving that of \(D\). This is valid both when infinity splits and when it ramifies; the valuations of base functions multiply by the local ramification index. Hence
\[
 \deg(C)\le 2b+a+\max(2,2u,3-u)\le5d+3\le 10J+58,
\]
as in (1). The argument also bounds degree in terms of \(J+g\) for a degree-two projection of geometric genus \(g\), by replacing the two simple branch places in the zero count with \(2g+2\).

## 5. Original-scale scope and an actual example

The type just obtained is already paid at \(M^\eta n^5\) by [the original one-place record cut](one-place-triple-surface-record-cut.md). More directly, for any fixed depressed coefficient \(\kappa\) it obeys the score-free polynomial condition
\[
 3(X+Y)(X-Y)^2-4(z+2r)(z-r)^2=0,\qquad 3r^2+\kappa=0.
\]
This is a nonzero bounded-degree equation in the first three exposed physical variables for either of the at most two choices of \(r\). The elementary grid bound gives \(O(n^2)\) true triples across all scores \(k\); choose three remaining roots and apply the binary divisor/norm bound to the last pair for \(M^\eta n^5\). The overall cutoff requires the preceding separately payable exceptional \(h\)-reducible and surface-singular strata.

The one-place possibility is real: \(\kappa=-3,k=38,e=3,r=1\) gives the smooth pencil with irreducible \(h=z^3-3z+38\) (check the signed divisors of \(38\)). Substituting \(t=2u\) above gives \(z=18u^2-2,\ X=3+u(z-1),\ Y=3-u(z-1)\), thus infinitely many integer points without a general sign restriction. This is not a sign-separated eighth-record counterexample.

## 6. Sharpness: infinitely many different three-place plane bisections at one score

The same \(\kappa=-3,k=38\) also gives an obstruction to any finite geometric menu, even when both the degree and the number of joint places are fixed. Its smooth diagonal curve
\[
 \mathcal D:\quad 2f(x)=h(z)
\]
is a projective plane cubic, smooth since its possible affine singular scores are among the already excluded \(k=\pm a,\pm3a\) and its boundary is smooth. It has the two distinct rational points \((3,1)\), \((3,-2)\). Using the former as origin, its rational torsion is trivial: it has good reduction at \(7,13\), and exact point counts \(6,13\) there. [Silverman, VII.3.1](https://www.math.ens.psl.eu/~obenoist/refs/Silverman.pdf#page=208) gives injectivity of prime-to-residue-characteristic torsion into each group, so the two counts leave no possible prime divisor of rational torsion. Thus there are infinitely many rational points on \(\mathcal D\).

For \(P=(x,z_P)\) on \(\mathcal D\) outside finitely many points, the tangent plane to \(S\) at \((x,x,z_P)\) is \(X+Y=\ell_P(z)\), where
\[
           \ell_P(z)=2x+\frac{f'(z_P)}{f'(x)}(z-z_P)
\]
is a nonconstant affine linear polynomial. These planes are distinct: restriction to \(X=Y\) gives the tangent line to the smooth diagonal cubic, and one line cannot be tangent at two distinct smooth points of a cubic. Any reducible plane section contains a line of \(S\). For each of its finitely many lines not containing \(O=[1:-1:0:0]\), there is only one plane through that line and \(O\), hence at most one such \(P\). The lines of \(S\) through \(O\) lie in its tangent plane \(X+Y=0\), giving exactly the three \(X+Y=0,\ z=\gamma W,\ h(\gamma)=0\). A plane \(X+Y=\ell_P(z)\) contains one of them only when \(\ell_P(\gamma)=0\). On \(\mathcal D\) this is a proper algebraic condition: the point \((3,1)\) gives constant \(\ell_P=6\), so the condition cannot hold identically for any \(\gamma\). Each exceptional condition removes only finitely many \(P\).

The remaining plane sections are geometrically integral singular cubics, rational by projection from their rational singular point \((x,x,z_P)\). They give quadratic projections to \(z\) from \(O\), which lies smoothly on each plane section because its tangent plane to \(S\) is \(X+Y=0\), not the chosen plane. They have exactly three joint places. Indeed \(s=\ell_P(z)\) has degree one, so infinity is unramified (the leading slope's cube is not \(4\)); its two points are joint places. The only possible finite polar place lies over the simple root of \(s\), which is not a root of \(h\) by the exclusion just made. There \(D\) has a simple pole, giving one more joint place. This supplies infinitely many distinct degree-three, three-place rational bisections on a single smooth surface with irreducible \(h\). Their union is Zariski dense in that surface, because a proper closed subset of the irreducible surface contains only finitely many irreducible curves as its maximal components. This does not imply that their union has a large count of integral points in any prescribed root set.

Every remaining geometrically rational bisection therefore has at least **three** joint places. For any individual geometrically rational bisection with \(3\le J\le J_0\), (1) supplies the missing bounded-degree hypothesis in [the coefficient-height-free multipole estimate](height-free-multipole-rational-curve-count.md). Consequently it has \(O_{\eta,J_0}(M^\eta)\) integral points in the polynomial-height box, without supplying any parameter height or curve degree. This does not sum an unrestricted family. Nothing in this note gives the necessary finite menu or a bound for genuinely higher-degree projections. The main scalar theorem remains open.

[Exact regression](../experiments/check_support_nonpure_two_sheet.py) checks both the trace-curve identity and the logarithmic-derivative relation used above.

*External comparison:* [Uppal, Props. 5.10–5.11 and 5.13](https://link.springer.com/article/10.1007/s00229-023-01498-z) studies the same cubic surface's line splitting fields. With his \(a=\kappa,3b-n=-k\), his second cubic is \(f_2(x)=-\kappa^3G(-x/\kappa)\) for the \(G\) of the preceding note. The paper's generic compositum result does not supply the exceptional-type Picard invariant calculation or a degree bound for these two-sheet charts.
