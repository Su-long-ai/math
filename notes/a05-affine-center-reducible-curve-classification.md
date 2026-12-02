# A05 — finish the reducible affine-center fibres: divisor branches or an affine line

**PROVED local classification.** Combined with the discriminant-sparsity note, this gives a target-scale \(n^{1+o(1)}\) continuation bound for every fixed source and fixed \((u,\Theta_{\mathbf Q})\), except when the target records lie on an affine line. A09 already pays the union of affine-line blocks at the global \(M^{o(1)}n^5\) target scale.

## 1. Factorization when the discriminant is square

Keep the notation of
a05-affine-center-discriminant-sparsity.md:
\[
F(H,z)=A(H)z^2+B(H)z+C(H),\qquad
A(H)=\frac{3(H^2-S^2)}{S^2},\quad S=S_0+u.
\]
If the discriminant is a square \(G(H)^2\), then \(G\in\mathbb Q[H]\): the square root of the monic rational polynomial \(S^2D(H)\) is uniquely determined after choosing its leading sign, and its coefficients are rational by descending coefficient comparison.

Over \(\mathbb Q(H)\),
\[
4A(H)F(H,z)
=(2A(H)z+B(H)-G(H))(2A(H)z+B(H)+G(H)). \tag{1}
\]
After clearing fixed denominators and removing common polynomial factors, every nonvertical component is linear in \(z\):
\[
a(H)z+b(H)=0,
\]
where \(a(H)\) divides \(H^2-S^2=(H-S)(H+S)\), up to a fixed nonzero rational constant.

For an integer point \((H,z)\), each linear factor of \(a(H)\) must divide \(b(H)\). By polynomial remainder,
\[
H-S\mid b(H)\Longrightarrow H-S\mid b(S),
\]
and similarly
\[
H+S\mid b(H)\Longrightarrow H+S\mid b(-S).
\]
Therefore:

- If at least one relevant endpoint value \(b(S)\) or \(b(-S)\) is nonzero, \(H-S\) or \(H+S\) divides a fixed nonzero integer. There are only \(M^{o(1)}\) possible \(H\), by the divisor bound.
- If all endpoint values corresponding to the factors of \(a\) vanish, then \(a\mid b\) in \(\mathbb Q[H]\), and the component is a polynomial graph \(z=Q(H)\).

Vertical components are supported on \(H=\pm S\), impossible for positive target roots because \(|H|<S\).

## 2. Every polynomial graph has forced leading term

The highest total-degree part of \(F\) is exactly
\[
F_{\mathrm{top}}(H,z)
=\frac{3H^2}{S^2}\left(z-\frac{H^2}{6}\right)^2. \tag{2}
\]
If \(z=Q(H)\in\mathbb Q[H]\) is a polynomial component, comparison of leading degrees in (2) forces
\[
\boxed{Q(H)=\frac{H^2}{6}+aH+b.} \tag{3}
\]
Indeed, degree greater than two makes the \(H^2Q(H)^2\) term dominant, degree less than two leaves the \(H^6\) term uncancelled, and at degree two the leading coefficient solves
\[
3c^2-c+\frac1{12}=0,
\]
whose double root is \(c=1/6\).

Substitute (3) into the exact scalar identity (1) of the discriminant note:
\[
q_1(H,z)
=\frac{H^3+3HS^2-6H(T_0+z)+8t}{6S}.
\]
The \(H^3\) terms cancel, so \(q_1(H,Q(H))\) is a polynomial of degree at most two. Also
\[
\Tau_1=T_0+Q(H)
\]
has degree at most two.

## 3. The two physical pair-gap conics

The four target roots are recovered from their two pair sums and pair square sums:
\[
s_U=\frac{S+H}{2},\qquad s_V=\frac{S-H}{2},
\]
\[
x_1^2+x_4^2=\frac{\Tau_1+q_1}{2},\qquad
x_2^2+x_3^2=\frac{\Tau_1-q_1}{2}.
\]
Consequently their squared gaps are
\[
d_U^2=(x_1-x_4)^2
=\Tau_1+q_1-s_U^2=:G_U(H), \tag{4}
\]
\[
d_V^2=(x_2-x_3)^2
=\Tau_1-q_1-s_V^2=:G_V(H). \tag{5}
\]
Both \(G_U,G_V\) are rational polynomials of degree at most two.

If either \(G_U\) or \(G_V\) is not a square in \(\mathbb C[H]\), the corresponding curve
\[
d^2=G(H)
\]
is geometrically integral of degree two. The actual roots give integer points with \(|H|,|d|\ll M\), so the affine-curve point bound gives
\[
O_\eta(M^{1/2+\eta})=n^{1+o(1)}
\]
possibilities. Each determines at most two ordered pairs, and the other pair has at most two orderings.

If one gap polynomial is a square over \(\mathbb C\) but not over \(\mathbb Q\), its integer solutions are confined to the zeros of its nonsquare constant factor, hence contribute \(O(1)\) values of \(H\).

If **both** \(G_U,G_V\) are squares in \(\mathbb Q[H]\), their square roots are affine-linear polynomials. Then
\[
x_1,x_4,x_2,x_3
\]
are all affine-linear functions of \(H\). The target records lie on a rational affine line in the four-root space. A09's affine-line cubic-level theorem bounds the contribution of all such line pairs globally by
\[
O_{P,\eta}(M^\eta n^5).
\]

Thus every polynomial-graph component contributes at most \(n^{1+o(1)}\) continuations per fixed source, \(u\), and \(\Theta\), unless it is part of the already-paid affine-line stratum.

## 4. Uniform per-center conclusion

Combining:
- the nonsquare-discriminant degree-\(\ge4\) curve bound;
- the divisor bound for non-polynomial components when the discriminant is square;
- the two pair-gap conic bounds for polynomial components;
- A09's global affine-line cut;

we obtain the local statement:

\[
\boxed{
\#\{\text{target records for fixed }r_0,u,\Theta\}
\ll M^{1/2+o(1)}=n^{1+o(1)}
}
\]
outside the global affine-line stratum.

Together with the previous note, the reducible case occurs for at most two \((u,\Theta)\) pairs per source, and is now classified rather than left as a black box.

## 5. What remains

This is still a **per-center** estimate. The global signed sum can involve many different \(u,\Theta\) values for the same source. The next step is to combine this fibre bound with A02's hybrid exact-shift energy so the \(\beta=0\) evaluation is controlled without summing absolute values over all centers.
