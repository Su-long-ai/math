# Absolute cuts for the true five-anchor weighted quartic

This continues the genuinely degree-three-in-\(H\) case of the
[implicit conic elimination](five-anchor-implicit-conic-forecasts.md#4-a-wider-weighted-quartic-subclass-and-an-exact-frontier),
where the actual score and the first five real roots are fixed.
The trapped genus-one chart from that note now has an absolute
\(M^\eta\) completion count for any fixed eligible \(j\)-menu
of true smooth charts. Every singular **rational** chart in the genuine
weighted-quartic branch also has that bound, without a
\(j\)-invariant or a proportionality requirement. This holds
for all fixed cubics, not just pure cubes, and counts
the actual resultant **off-diagonal** as well as any diagonal
completions when its forecast condition is met.

Use the notation of the linked elimination. The actual
\(D(H)=D_c(H)/\alpha\) is an irreducible rational cubic; its
reducible exceptional anchors have the already proven absolute
budget. The weighted shear has rational \(\mu=1-\lambda\ne0\).
Retain its genuinely new coefficient \(A_*=4g_3\ne0\).
The weighted plane relation after eliminating the true offset
has the exact shape
\[
                 A_* H^2+P_2(V)H+J_2(V)=0,\qquad
                 V=3\mu U-2H,\quad U=a+b.
 \tag{1}
\]
Here \(P_2,J_2\) have degrees at most two and \(P_2\) has
degree two with nonzero leading coefficient \(\mu^2\).
The actual \(H,U\) are integers and \(V\) lies on a known
rational denominator lattice fixed by \(\mu\).
All these quantities have polynomial height in \(M\),
and an arbitrary real supplied forecast can be replaced
by one with bounded rational height as in the original
conic elimination (preserving the required degree and
linear resonant identities when working in this chart).

The exact discriminant is
\[
                \Delta(V)=P_2(V)^2-4 A_* J_2(V),\qquad
                Y=2 A_* H+P_2(V),\qquad Y^2=\Delta(V).
 \tag{2}
\]
It is always a genuine quartic, unlike the separate
pure-secant quadratic graph where a cubic discriminant
can arise. The extra true relation
\(R=2D(H)/(3U)\in\mathbb Z\) is retained until after
the \(H,V\) counting step. At fixed \(H\), the true
\(R\) is divisor-thin by its nonzero \(D(H)\), and
at fixed \(H,V\) it is fixed; either gives only
\(M^\eta\) real triple completions as before.

## 1. All singular genuine quartics

Suppose \(\Delta\) has a repeated geometric root.
Write it as \(\Delta(V)=B(V)^2 C(V)\) over \(\mathbb Q\)
with \(C\) squarefree up to rational scalar. Its squarefree
part has degree zero or two. Exclude the bounded set
\(B(V)=0\) by fixed \(V\). For degree two,
\((Y/B(V))^2=C(V)\) with \(Y/B(V)\in\mathbb Q\).
After substituting the fixed denominator lattice for \(V\),
clear the fixed rational coefficients by a square.
The resulting rational square root of an integer is
an integer. Completing the square gives a bounded-height
binary norm with nonzero right-hand side, because the
quadratic \(C\) is squarefree. The uniform norm argument
includes both split and indefinite forms, so there are
\(M^\eta\) true values of \(V\), and boundedly many \(H\)'s
per \(V\).

If \(C\) is a nonsquare rational constant, no such
rational \(Y/B(V)\ne0\) is possible. Otherwise \(\Delta\)
is an actual rational polynomial square, so (1) is the
union of two polynomial graphs \(H=H_*(V)\) of degree
at most two. An affine nonconstant \(H_*\) cannot solve
(1) identically: the \(P_2 H_*\) term would have degree
three while the other terms have degree at most two.
A constant \(H_*\) has its usual divisor bound. For a
genuine quadratic graph \(H_*\),
\(U(V)=(V+2H_*(V))/(3\mu)\) is also quadratic. Its
polynomial gcd over \(\mathbb Q\) with \(D(H_*(V))\)
is nonconstant only if it has a common geometric root;
modulo \(U(V)\) one has \(H_*(V)=-V/2\), so that factor
would divide the irreducible cubic \(D(-V/2)\), impossible
for a quadratic \(U\). Now the true divisibility from
\(R=2D(H)/(3U)\) makes the integer-lattice value of
the denominator divide a fixed nonzero resultant after
clearing fixed denominators. This pins \(V\) up to the
same divisor-size menu. This proves the absolute bound
even in all degenerate perfect-square cases; no separate
linear relation between \(P_2\) and \(J_2\) is needed.

## 2. Smooth charts with fixed arithmetic twist input

If \(\Delta\) is squarefree, a genuine rational point
\((V,Y)\) gives a rational genus-one quartic chart.
If all its occupied points lie on \(Y=0\), there
are already at most four. Otherwise choose a genuine
bounded point with \(Y\ne0\) and use the explicit
height-controlled map and
[fixed-\(j\) lattice packing](fixed-j-rational-points-and-pure-secant-forecasts.md).
It applies if the forecast chart's \(j\) lies in any
fixed finite list, allowing **arbitrary** quadratic
twists and all quartic twists at \(1728\). At \(j=0\)
impose the same fixed finite list of short coefficient
squareclasses from that note, rather than assuming a
fixed relevant cubic-division field while changing it.
The true \((V,Y)\) of (2) have polynomial height
because the input and forecast coefficients do. Thus
there are \(M^\eta\) occupied values before even testing
the actual integer \(R\) or the final pair-root
discriminant.

Summing the same five independent actual anchors and
an arbitrary \(J\)-menu of these forecast charts gives
the absolute \(O_\eta(M^\eta(1+J)n^5)\) cut.
The uniform statement here is for polynomial-height
supplied charts with established \(j\), or for those
equipped with a polynomial-height equivalent chart.
For an arbitrary real polynomial one may replace it by
a rational one preserving the linear chart conditions,
but a given algebraic **\(j\)-locus** need not be preserved
by arbitrary rational replacement; the relevant invariant
must actually be verified on the rational chart being
counted. General smooth charts with varying \(j\), and
the extraction of any short forecast list from a true
unrestricted comparison, remain unproved.


## 3. Actual singular chart with four distinct roots

For the pure actual block \((a,b;c,e)=(1,2;3,4)\), its score
is \(-82\), \(H=-4\), \(V=17\), and the virtual \(D\) is
irreducible. Take the genuine resonant weighted chart
\(\mu=1,\ A_*=-22,\ B=55/6,\ C=230/3\) in the notation
of the conic elimination. It contains the true block and has
\[
          \Delta(V)=\frac{(V-17)^2(9V^2+24V+2128)}9 .
\]
The remaining quadratic is squarefree; this is exactly the
singular norm sector, not a fake generic quartic or a claim of
large actual fibre. The earlier smooth regression remains
genuinely nonsingular (and has a fixed rational \(j\) as a
single chart). The [exact checks](../experiments/weighted_quartic_and_turn_norm_checks.py)
verify both.
