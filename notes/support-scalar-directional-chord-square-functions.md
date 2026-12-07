# Literal scalar chord square functions along several ordinary directions

**Unrestricted scalar \(E_8\) open.** This is a new, one-dimensional use of the centered horizontal-square argument in [Maldague, Proposition 5.1, (19)–(21)](https://arxiv.org/html/2612.07774v1#S5). It improves the choice of groups in the earlier [ordinary gap-only scalar argument](support-scalar-weighted-gap-alphabet-high-band.md), not the source required to make a short group list. In particular neither Maldague's two-dimensional Theorem 1 nor its high-amplitude Theorem 2 is being restricted to a line. At raw length \(M\asymp n^2\), the latter theorem's indicator cutoff \(C\sqrt M\,n^{1/4}\asymp n^{5/4}\) is above the largest possible scalar value \(n\). The lifting proof of Proposition 6.1 also uses exact horizontal frequency balance \(d_1+d_2=d_3+d_4\) before smoothing; this is not an identity for the scalar fourth moment of a chord sum after dropping that coordinate.

Let \(P(x)=a x^3+b x^2+c x+d\in\mathbb Z[x]\) be fixed, \(a\ne0\), and work on a sufficiently far one-sign monotone tail of actual integer roots of polynomial height in \(M\). Finitely many bounded roots can be paid separately by the usual scalar moment triangle and binary divisor estimates. On the tail \(P\) is injective, and the magnitudes of the centered linear coordinate \(3a x+b\) are strictly monotone.

## 1. Genuinely arbitrary physical chord graph, fixed direction chart per chord

Let \(\mathcal E\) be any preassigned actual subset of ordered physical chords \(x\ne y\), each with coefficient \(w_{xy}\). A direction chart supplies coprime nonzero integers \(A,B\) of polynomial height, and groups its actual chords by their exact value \(s=A x+B y\). We allow up to \(J\) charts with a preassigned single chart for each actual chord; no equal labels across different charts are merged. Require the actual orientation as follows:
- If \(AB>0\) or \(-AB\) is not a square, no orientation condition beyond \(x\ne y\).
- If \(AB<0\) and \(-AB\) is a square with \(|A|\ne|B|\), normalize \(A>0>B\) by changing both signs if necessary. Use \(x<y\) when \(|A|>|B|\) and \(x>y\) when \(|A|<|B|\), on the positive tail. On the negative tail take the corresponding order of the magnitudes of the centered raw coordinates.
- The ordinary gap chart \(A+B=0\) has no additional orientation rule.

Set
\[
  H(\theta)=\sum_{(x,y)\in\mathcal E}w_{xy}e(\theta(P(x)-P(y))),\quad
  S=\sum_{\mathcal E}|w_{xy}|^2,\quad
  C=\sum_{\mathfrak g}\sqrt{\sigma_{\mathfrak g}},\quad
  \sigma_{\mathfrak g}=\sum_{(x,y)\in\mathfrak g}|w_{xy}|^2,
\]
where \(\mathfrak g\) runs over nonempty actual (chart, \(s\)) groups of positive weight. Then
\[
                               \int_{\mathbb T}|H|^4\ll L J S C^2 . \tag{1}
\]
The conclusion is for the actual scalar Fourier variable and exact physical grouping. It cannot be used with a different chart selected after seeing \(\theta\), unless a separate bound pays those selections.

## 2. A fixed nonzero scalar frequency in one direction has few true representations

Suppose \((x,y),(x',y')\) lie in the same chart and group. Put
\[
     x-x'=B h,\quad y-y'=-A h,\quad X=x+x',\quad Y=y+y',
     \quad \nu=P(x)-P(y)-P(x')+P(y').
\]
The integer \(h\) exists by coprimality; when \(\nu\ne0\) it is nonzero and divides \(\nu\). The direct cubic subtraction is
\[
 4\nu/h=a[3B X^2+3A Y^2+(A^3+B^3)h^2]+4b(BX+AY)+4c(A+B).
\]
Completing squares gives exactly
\[
 B(3aX+2b)^2+A(3aY+2b)^2
    =12a\nu/h-3a^2(A^3+B^3)h^2+(4b^2-12ac)(A+B).                \tag{2}
\]
In particular the raw sum direction \(A=B=1\) gives a sum-of-two-squares receiver, and the ordinary gap direction \(A+B=0\) keeps a nonzero norm at every \(\nu\ne0\).

Once \(h\mid\nu\) is chosen, multiply (2) by \(B\) to get \(U^2+AB V^2=N_0\), with \(U=B(3aX+2b)\), \(V=3aY+2b\), \(N_0\) of polynomial height. If \(AB>0\), extract its square part and regard this as a norm in an imaginary quadratic field. A nonzero norm has at most \(L\) ideals of this norm (at each rational prime at most two prime ideal factors), and at most six unit multiples per principal ideal. The zero norm permits only \(U=V=0\). If \(-AB>0\) is nonsquare, the same argument uses a real quadratic field, with \(O(\log M)\) units of admissible size per principal ideal. To see uniformity, both real embeddings have polynomial upper bounds, their product is the fixed nonzero integer norm, and consecutive unit absolute values are separated by at least the golden ratio (use the integral trace and norm \(\pm1\)). Zero norm again permits only \(U=V=0\). If \(-AB>0\) is a square, nonzero norm factors into two integer divisors. Its zero norm is impossible here: when \(A+B=0\), the right side of (2) is \(12a\nu/h\ne0\); when \(A+B\ne0\), it would demand
\[
                   |3aX+2b|/|3aY+2b|=\sqrt{|A|/|B|},
\]
which is on the opposite side of 1 from the ratio allowed by the preassigned orientation on the tail. Thus every possible case gives at most \(L\) pairs \((X,Y)\), hence at most \(L\) true pairs of chords for each fixed nonzero \(\nu\) in one chart. This upper does not require the chart's common group \(s\) to be supplied.

A control of the zero Fourier coefficient is also necessary. Along \(A x+B y=s\) the score \(P(x)-P(y)\) is cubic in the integer line parameter unless \(A+B=0\), by leading coefficient \(a(B^3+A^3)\). In the gap case it is quadratic with nonzero leading coefficient because \(x\ne y\). Thus in every group its score fibres have size at most three. They need not be strictly injective for an arbitrary signed direction.

## 3. The exact scalar centering, including internal diagonal collisions

Put \(q_{\mathfrak g}=\sqrt{\sigma_{\mathfrak g}}\), and let \(D_{\mathfrak g}\) be the actual chord exponential sum for the group. Cauchy with these positive weights gives
\[
 |H|^2\le C\,Q,\qquad Q=\sum_{\mathfrak g}|D_{\mathfrak g}|^2/q_{\mathfrak g}.
\]
The constant Fourier coefficient \(\Delta\) of \(Q\) is the exact within-group score diagonal, not just the raw pair diagonal. The fibre bound in §2 shows \(0\le\Delta\le3C\), even for complex weights. For \(Q_0=Q-\Delta\), group the true nonzero scalar frequencies \(\nu\), and use the \(LJ\) representation upper of §2 before Plancherel:
\[
 \int |Q_0|^2\ll L J\sum_\mathfrak g q_{\mathfrak g}^{-2}
                   \sum_{e,e'\in\mathfrak g}|w_ew_{e'}|^2
                 =L J S.
\]
On \(|H|^2\ge6C^2\), \(Q\ge2\Delta\), so \(|H|^4\le4C^2|Q_0|^2\). On the complementary set \(|H|^4\le6 C^2|H|^2\); ordinary binary exact score differences give \(\int|H|^2\ll LS\) since every actual chord is nonzero. This proves (1).

For \(F=\sum_x u_xe(\theta P(x))\) with arbitrary physical root weights, every unordered actual chord can be oriented separately before assigning it a chart and given its actual coefficient \(u_x\overline{u_y}\). Flipping it conjugates its term and preserves its real contribution. Thus \(|F|^2=\sum |u_x|^2+2\Re H\) exactly for any complete physical assignment. The \(J=1\) versions include the raw gap and raw sum alphabets, and we also have the corresponding bound for a genuine dominant subgraph if the rest is paid separately. An unrestricted genuine cover with \(J=L\) and \(C^2\ll L n^3\) would give fifth power for indicator roots, but no such cover is supplied here. A small **single** unrestricted linear alphabet by itself is already close to a small ordinary difference alphabet by the Ruzsa triangle bound; the extra flexibility of (1) is on actual selected physical chords or several genuine chart directions, not a claim of a global improvement for arbitrary raw sets.

## 4. The split orientation cannot be omitted from this square-function argument

Take the fixed positive pure cubic \(P(x)=x^3\), the split chart \((A,B)=(4,-1)\), and any of \(m\) distinct even integers \(Y\ge12\). Place the two actual chords
\[
                   (Y-1,Y/2-4),\quad (Y+1,Y/2+4)
\]
in the graph, each of weight 1. They share the genuine group \(s=7Y/2\), and their nonzero true scalar score-frequency difference is \(\nu=126\) for every \(Y\). The two centers in (2) have \(X=2Y\) and the second center \(Y\) itself, so the split norm is exactly zero. Both chords have \(x>y\), the wrong orientation for this chart. Each group has \(\sigma=2\), and its centered contribution is \(\sqrt2\cos(2\pi126\theta)\). Therefore \(Q_0=\sqrt2 m\cos(2\pi126\theta)\), so \(\int |Q_0|^2=m^2\) while \(S=2m\). The asserted \(LS\) centered bound really fails without the orientation condition. This is not a counterexample to a scalar eighth-moment bound on full sets; the original full real chord sum can choose the legitimate reversed orientation.

[Exact directional regression](../experiments/check_scalar_directional_chord_norms.js): 123,112 actual same-group ordered chord pairs, 6 genuine score-diagonals, 22,688 screened split norm tests and 295 members of the wrong-orientation pure-cube family.
