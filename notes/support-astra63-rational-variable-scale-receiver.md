# Multiplicative energy of a genuine one-root rational read

**Proved arithmetic receiver.** This extends the affine and fractional
linear reads in the [two-ninth note](../checkpoints/original-cubic-exactly-two-connected-ninths.md#1-a-two-ninth-palette-and-a-fractional-linear-walk-read).
Let \(X\subset[-M,M]\cap\mathbb Z\), \(|X|=n\), and let \(V=P/Q\)
be a nonconstant rational function of bounded degree, with a coprime
integral presentation of polynomial height. Remove the boundedly many
zeros and poles. Uniformly for such functions,
\[
 \#\{(a,b,c,d)\in X^4:V(a)V(b)=V(c)V(d)\}\ \le\ M^{o(1)} n^2.          \tag{1}
\]
This counts ordered roots even if \(V\) has coincident outputs.
Moreover, at every nonzero product except possibly one, the pair
count is \(M^{o(1)}\). The sole possible exception is
\((\operatorname{lc}P/\operatorname{lc}Q)^2\) when the degrees agree.

## 1. Cross cancellation is finite up to two rational ratios

Fix an actual nonzero product \(k\). Its reduced numerator and
denominator have polynomial height. For any actual \(a,b\)
producing it put \(g_a=\gcd(P(a),Q(a))\), and likewise \(g_b\).
Both divide the nonzero polynomial resultant of \(P,Q\), by
the integer Bézout identity from the Sylvester matrix. The
resultant has polynomial height since the degrees are bounded.
Thus \(g_a,g_b\) have at most \(M^{o(1)}\) choices.

Use the reduced signed pairs \(p_a=P(a)/g_a,\ q_a=Q(a)/g_a\)
and likewise for \(b\). Put \(u=\gcd(p_a,q_b)>0\),
\(v=\gcd(p_b,q_a)>0\). Then the signed integers
\[
     p_a/u,\quad p_b/v,\quad q_a/v,\quad q_b/u
\]
have numerator product and denominator product equal, up to a
simultaneous sign, to the reduced numerator and denominator of
\(k\). Indeed each fraction was already reduced, and both possible
cross gcds have now been removed. Thus there are \(M^{o(1)}\)
possibilities for these four integers. For any one such possibility,
\[
                     P(a)=c_1Q(b),\qquad P(b)=c_2Q(a),               \tag{2}
\]
where \(c_1=(g_a/g_b)(p_a/u)/(q_b/u)\) and \(c_2\) is the
complementary ratio. In particular \(c_1c_2=k\).

If one of \(P,Q\) is constant, (2) already fixes both variables
up to bounded ambiguity. Otherwise neither plane curve in (2)
has a vertical or a horizontal component. If they have a common
absolutely irreducible component, put \(a,b\) on its smooth
projective model and choose a pole of the nonconstant function
\(a\). The first identity in (2) forces \(b\) also to have a
pole there. Their product \(V(a)V(b)\) is exactly the nonzero
constant \(k\) on the component. If \(\deg P>\deg Q\) both
factors have poles; if \(\deg P<\deg Q\) both have zeros.
Both cases contradict the nonzero constant. If the degrees
are equal, evaluation at the two poles instead forces
\(k=(\operatorname{lc}P/\operatorname{lc}Q)^2\).

Away from the possible exceptional product, affine Bézout
therefore bounds (2) by a fixed number of points per divisor
choice. At the exception, each \(a\) determines \(V(b)\) and
hence at most a bounded number of \(b\)'s. Squaring and summing
the representation count, using total at most \(n^2\), proves
(1).

## 2. True score plus a variable multiplicative scale

For a fixed \(V\), suppose an actual bipartite incidence graph
uses left labels \(H\), right labels actual \(K\) with a fixed
physical read \(Z_K\), and actual root colours \(t\) on edges:
\[
                   K=H-g(t),\qquad Z_K=V(t)/\alpha_H ,
\]
where \(g\) is the true integral score and each
\(\alpha_H\ne0\) is a rational of polynomial height. As in the
[dependent ninth proof, §6](https://github.com/Su-long-ai/math/blob/8783403b93e6ea44b4465759f616ea31ae50745e/notes/support-astra63-dependent-ninth-fibre-cubic-tensors.md#6-an-isolated-top-ruler-and-three-linked-leaf-heads),
a four-edge walk yields both
\[
 \frac{V(a)V(b)}{\alpha_H}=\frac{V(c)V(d)}{\alpha_{H'}},
 \qquad
             g(a)+g(b)-H=g(c)+g(d)-H' .
\]
The proof's squared character norm at each actual additive
angle is bounded by (1); no character-factorization of \(V\)
itself is needed. The same polynomial-height Poisson
hypercontractivity and the true score orthogonality then bound
the endpoint-walk count by \(M^{o(1)}nq\cdot n\) for \(q\)
left labels. A starting label and ordered colours recover the
walk, since the true score fixes each next level. Thus with
\(v\) right labels, two Cauchy inequalities give
\(I\le M^{o(1)}\sqrt{nqv}\) for the actual incidence count
\(I\), just as for the affine and fractional linear shapes.
It is enough for \(V\) to be fixed separately on each true palette
class with controlled total number of classes. An arbitrary
level-dependent rational function not captured by that palette
does not satisfy this hypothesis.

This is a conditional readout price, not a supply of a
true rational function, an early secant menu, or the scalar
eighth-moment bound.
