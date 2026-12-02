# Absolute norms of the exact non-unity B04 multiplier branches

This is a uniform **rooted exact selector lemma** for the leading
multiplier in B04's rational \((3,3)\) correspondence, for every
fixed cubic and every nonzero literal \(t\). It avoids the quartic
pair-product resultant for a designated active edge. It does not
assert that the other half of a weighted contour supplies a short
menu of every needed edge, nor give a global cycle density bound.

Use \(f(x)=x^3+\kappa x\) after the fixed affine depression.
A true native directed edge \(D\longrightarrow C\), with companions
\(A,B\), satisfies \(f(A)-f(B)-f(C)+f(D)=t\ne0\).
Let \(r=C-D\ne0,\ j=A-B\ne0,\ v=A+B-2D\).
Define the two literal interval-cube differences
\[
 N_D=(A-D)^3-(B-D)^3-r^3,\qquad
 N_C=(A-C)^3-(B-C)^3+(D-C)^3 .
\]
These are literal integers, not phase residues or normalized scores, with
\(N_C-N_D=-3rj(v-r)\). In the exact B04 expansion, the always
present multiplier \(\mu=1\) is separate. The non-unity
quadratic, with the common \(r^3\) denominator cleared, is
\[
 Q(\mu)=N_D(\mu-1)^2
      +3r(jv-r^2)(\mu-1)+3r^2(j-r).
\]
Indeed put \(\alpha=j/r,L=(B-D)/r\) in the B04 leading factor
\(A_2(\mu-1)^2+3A_1(\mu-1)+3(\alpha-1)\), with
\(A_2=(L+\alpha)^3-L^3-1,\ A_1=(L+\alpha)^2-L^2-1\).
Then the coefficient of \(\mu^2\) is \(N_D\) and the constant
coefficient is \(N_C\). Ratios below require only the literal
nonzero defined quantities indicated. A zero multiplier cannot
be a factor in a product equaling one.

## 1. Norm compression uses the whole literal field

Suppose an exact selected branch product
\(\prod_i\mu_i^{\epsilon_i}=1\), with traversal signs
\(\epsilon_i=\pm1\), includes a non-unity root of an
irreducible quadratic \(Q_i\). Take the norm from a number
field containing all the chosen roots to \(\mathbb Q\).
An irreducible active factor contributes
\(\beta_i=N_{C_i}/N_{D_i}\) raised to half the field degree;
a rational active factor contributes \(\mu_i\) raised to
the full degree. Unit branches contribute one. Thus
\[
 \prod_{\mathrm{irreducible\ active}\ i}\beta_i^{\epsilon_i}
 \prod_{\mathrm{rational\ active}\ i}\mu_i^{2\epsilon_i}
 \in\{1,-1\}. 
\]
No linear disjointness of quadratic number fields is required.
In particular, with the other actual edges and their branch
choices fixed, an irreducible-active designated edge has
at most two proposed literal values of \(\beta\); a rational-active
designated edge has its \(\mu\) fixed outright by the other
selected multipliers, if that value is rational. A directed
reverse uses the reciprocal multiplier. If all chosen
multipliers are rational, use the original product directly.
This operation is on the exact characteristic-zero product;
a congruence of leading multipliers at the selected prime
does not yield a rational norm condition.

## 2. An exact norm ratio fixes only divisor-many actual edges at one root

Fix \(D,t\) and a supplied rational \(\beta=N_C/N_D\)
with \(N_D\ne0\). This does **not** expose \(C,A,B\).
Let
\[
     \mathcal G_D(r)=t+f(D+r)-f(D)=f(A)-f(B).
\]
The actual nonzero \(j\) divides \(\mathcal G_D(r)\).
For \(\beta\ne1\), write \(\beta-1=a/b\) in lowest terms.
Since \(j\mid N_C-N_D\) and \(N_D\equiv-r^3\bmod j\),
we have \(j\mid a r^3\). Therefore
\[
                              j\mid a t^3 .
\]
For any prime \(\ell\), if \(v_\ell(r)>v_\ell(t)\),
then \(v_\ell(\mathcal G_D(r))=v_\ell(t)\). Otherwise
\(v_\ell(j)\le v_\ell(a)+3v_\ell(r)
 \le v_\ell(a)+3v_\ell(t)\). This proves the stated
divisibility without resultants or a restriction on \(r\).
If the proposed \(\beta\) is attained, its reduced numerator
and denominator have polynomial height automatically, from
the two actual \(N\)'s, regardless of how it was predicted.

For fixed \(j\), the exact score is an absolutely irreducible
plane equation in \(r,v\):
\[
 E=j\{j^2+3(v+2D)^2+4\kappa\}
   -r\{r^2+3(r+2D)^2+4\kappa\}-4t=0 .
\]
It is a square in \(v+2D\) equated to a cubic of nonzero
leading coefficient in \(r\), which cannot be a rational
square even over \(\overline{\mathbb Q}(r)\).
The norm-ratio equation is a polynomial of total degree
at most three. Its \(r^3\) and \(v^2\) coefficients, after
normalizing by \(4\), identify the only prospective
constant proportion to \(E\) as \(\beta-1\); the difference
has an explicit nonzero \(rv\)-coefficient \(12j\).
Thus it cannot contain \(E\), and Bézout gives at most
nine choices for \(r,v\). These give the actual rooted edge
up to parity, which can only decrease the count.

If \(\beta=1\), then \(v=r\), i.e. the literal pair sums
are equal \(A+B=C+D=2D+r\).
Now \(h=j-r\mid 4t\), as
\[
 4t=h\{j^2+jr+r^2+3(2D+r)^2+4\kappa\}.
\]
At fixed divisor \(h\), the bracket after \(j=r+h\)
is genuinely quadratic in \(r\) (leading coefficient 6).
This also gives a divisor-sized rooted fibre. Thus the
literal norm ratio selector is uniform in all cases.

## 3. A fixed rational quadratic root also has a divisor-sized rooted fibre

Let \(\lambda=l/m\in\mathbb Q\) be a proposed rational root
of the above quadratic \(Q\) (not merely the separately
available root one of the full leading cubic).
Modulo \(j\), the equation \(m^2 Q(\lambda)=0\)
reduces to
\[
             j\mid (l^2+lm+m^2) r^3 .
\]
The positive integer \(l^2+lm+m^2\) is nonzero and is of
polynomial height whenever the selector is attained: the
rational-root theorem applies to the nonzero actual
quadratic with coefficients of polynomial height.
If its quadratic leading coefficient vanishes, use the
remaining linear polynomial; an identically zero
\(Q\) would force \(\alpha=1,L=0\), hence repeated physical
endpoints, excluded on genuine edges. Combining this
with \(j\mid\mathcal G_D(r)\) as above gives
\(j\mid (l^2+lm+m^2)t^3\).
At fixed \(j\), the polynomial \(Q(\lambda)\) has total
degree at most three in \(r,v\). Its \(r^3\) coefficient
is \(-(\lambda^2+\lambda+1)\), whereas its \(v^2\)
coefficient is \(3j(\lambda-1)^2/4\). If it were
proportional to \(E\), these would force \(\lambda=0\).
Even then the nonzero \(rv\) term would rule out
proportionality. Bézout finishes with at most nine
solutions per signed divisor \(j\), including \(\lambda=1\)
if it happens to be a root of this quadratic.

Together, (1)--(3) make a designated active edge
\(O_\epsilon(M^\epsilon)\)-thin at its first actual
root once the other exact branch choices have determined
the norm or rational selector. When the graph
endpoint \(C\) is already fixed, the old binary score
divisor estimate already gives a thin fibre; the new
point is that **\(C\) may still vary**. One should not
count all marked cycles by conditioning a forbidden edge
on its own remaining path and then pretending its menu
was supplied by the opposite half.

## 4. Individual end coefficients and a private-prime nonidentity test

At fixed \(D,t\) assume \(D>0\) and the monic cubic
\(\mathcal G_D(r)=t+f(D+r)-f(D)\) is irreducible over
\(\mathbb Q\). Then a supplied fixed integer value of
**either** \(N_D\) or \(N_C\) has \(M^{o(1)}\) rooted
completions. For either value \(N\), we have \(j\mid
r^3+N\) by literal evaluation modulo \(j\), and
\(j\mid\mathcal G_D(r)\). Their resultant is nonzero:
the first polynomial is monic of degree three with zero
quadratic coefficient, and \(\mathcal G_D\) has quadratic
coefficient \(3D\ne0\). By irreducibility they cannot share
a factor. Thus \(j\) is a divisor of a fixed nonzero
polynomial-height integer. At fixed \(j\), compare the
same irreducible score polynomial \(E\) with the end
coefficient equation. For \(N_D\) the difference
\(E-4(N_D-N)\) has nonzero \(v\) coefficient \(12Dj\);
for \(N_C\) the \(rv\) term is nonzero. Their cubic
\(r^3\) terms fix the only possible proportionality.
Bézout finishes.

The excluded \(D\)'s are a divisor-sized literal set
at each fixed nonzero \(t\). A reducible monic cubic
has an integral root \(r_0\), of polynomial height.
Then \(f(D)-f(D+r_0)=t\) gives a true nonzero integer
chord by ordinary-gap divisors, whether or not \(D+r_0\)
is in the source. This is a per-level anchor statement;
any aggregate deletion must use the actual rooted degree
budget. In the full raw fixed-level application the
marked \(D\)'s have at most \(M^{o(1)}n\) blocks by choosing
\(C\) and recovering its companion score, so the paired
eight-root sector is \(M^{o(1)}n^5\).

Suppose an active irreducible edge has one prime \(\ell\)
with \(v_\ell(N_C/N_D)\ne0\), and no end coefficient
at any other active edge is divisible by \(\ell\).
Also require the rational selected multipliers of other
active edges to be \(\ell\)-units. The latter follows
from both their integer leading and constant coefficients
being units: a nonzero root with positive or negative
valuation cannot solve such a polynomial, even if its
linear coefficient is divisible by \(\ell\). The norm
identity of Section 1 is then impossible. This is an exact
private **end-coefficient** prime criterion, not a private
ordinary \(h\)-prime claim. At a good rooted \(D\), requiring
\(\ell\mid N_D\) or \(\ell\mid N_C\) costs at most
\(M^{o(1)}(1+M^3/\ell)\) possible edges, by the individual
coefficient lemma and the literal height \(O(M^3)\).
Thus in a near-regular rooted graph of degree \(d\), a
supplied prime \(\ell\gg M^3/d^\eta\) gives only
\(M^{o(1)}d^\eta\) competing rooted edges. This can be
used in a local forbidden-edge count when its other
window/multiplicity hypotheses really hold. We do not
force any such huge prime or an active irreducible
selection from arbitrary high excess.

[Exact regression](../experiments/check_support_b04_multiplier_norm_palette.js)
checks literal coefficients, divisor divisibilities and the
equal-center stratum on actual integer four-root edges.
