# A fixed affine centre: the true anchor determinant and a large disjoint fibre

**Proved.** The [affine decoder](original-native-raw-mesh-one-affine-parameter.md)
also works with **both centre and scale fixed in advance**.
In particular there is no remaining global seed in the
zero-centre version. One gets many pairwise disjoint true books
at a single slope and a single nonzero integer lag. The scalar
cut remains **open**.

## 1. Precise upgrade

Retain all the notation and exponents of the affine decoder.
In particular \(q\asymp n^\beta\), \(\beta\ge1\), is the native
score prime, \(p\asymp n^\alpha\) the auxiliary raw prime or a
fixed modulus (possibly \(1\)), \(m=pq\),
\(\alpha+\beta<1+\delta\), \(T\ge n^{5+\delta}\), and
\(H_A(d)\ge T/L_0\) with \(L_0=n^{o(1)}\).
Preassign an integer \(c\) of polynomial height **before**
averaging over \(q\); it can depend on the input and on \(p\).
In particular take \(c=0\).

For almost all pairs with the fixed injective chart \(B\) from
the preceding proof, use the actual field ratio
\[
          \tau=s/(u-c),\qquad \tau\notin\{0,1,-1\}.
\]
Require \(u\ne c\). For each \(\tau,v\) let \(\mathcal R_{\tau,v}\)
be the ordered books
\[
 (x,y,x',y')\in B^4,\quad x\equiv y,\ x'\equiv y'\pmod p,
 \quad v=z_x-z_y-z_{x'}+z_{y'}\in m\mathbb Z\setminus\{0\},
\]
with four distinct roots and that ratio, where \(u=z_x-z_y\)
and \(s=z_x-z_{x'}\) modulo \(q\). If \(c=0\), the two opposite
pairs in each book have the same score sum modulo \(q\) and
their oriented differences satisfy
\[
          z_{x'}-z_y
                  =\frac{1-\tau}{1+\tau}(z_x-z_{y'})\pmod q.
\]
So the only new label on the chart is \(\tau\); applying the
linear transform to the first book's opposite sources and
its inverse to the second book's sources gives the unique four
targets if they exist.

Let \(w\ge0,\ \widehat w\ge0,\ w(0)=1\) on \(\mathbb F_q\)
and \(W=\sum w\ge L' n^4p q^2/T\) with \(L'\) sufficiently
large and subpower. Then for bounded nonnegative lag weights
\(0\le b_\tau(v)\le1\) as in the preceding proof
\[
 \operatorname{Re}\sum_{\tau,v}
  w(\tau)b_\tau(v)e(-dv)
   \#\{(r,r')\in\mathcal R_{\tau,v}^2:r,r'\text{ disjoint}\}
                         \ \ge\ \frac{W T}{L p^3 q^3}.             \tag{1}
\]
All such \(w\) are allowed after the typical primes and the
chart are chosen. An arbitrary nonzero scaling of the slope
menu is included by replacing \(w(\tau)\) by \(w(k\tau)\).
In particular every difference set \(E-E\) with
\(|E|\ge L'n^4p q^2/T\) contains a good slope, using the
normalized autocorrelation of \(1_E\). There is no arbitrary
individual preselected slope assertion.

Moreover, keeping just fibres admitting a matching of at least
\[
                  \frac{W T}{L n^4 p q^2}                       \tag{2}
\]
books on disjoint sets of four roots still gives (1) with a
changed loss. Thus for \(w=1,\ q\asymp n,\ p=1\) there is a
single nonzero integer lag and a single nontrivial slope,
at the preassigned centre, with at least \(n^{\delta-o(1)}\)
disjoint true books. Near sixth scale this is \(n^{1-o(1)}\).
With \(W\) only at the menu threshold, (2) need not give
a fixed-power matching. The two resource claims should not
be conflated.

## 2. Omit the prescribed horizontal residue

In §3 of the preceding proof omit \(u=c\) for the fixed
centre and use the same positive test inside all other classes.
Its lower is \(\gg (W/q^2)|V-V_c|^2\), by Cauchy (take
\(V_0=0\)). Here \(|V_c|\le n\) by score injectivity:
one first endpoint determines the other modulo \(q\), hence
as a true root. Thus
\(|V-V_c|^2\ge V^2/2-n^2\), and the cost after integration
against \(G_B(\theta+d)\) inside this lower is at most
\(Ln^4\), negligible against \(T/(L p^2)\).
The same cosine mask removes \(\tau=\pm1\); the same
first-book deletions and the same clipping at each
\((\tau,v)\) give (1) **before** paying cross-book contacts.
There is now no average over the centre or scale.

## 3. Sum the true contact squares over all slopes

For \(X\) an actual anchor score, write \(N_{\tau,v}(X)\)
for the number of books containing its root in any of the
four positions. The key estimate for almost all pairs is
\[
          \boxed{\quad
            \sum_{\tau,v,X} N_{\tau,v}(X)^2
                            \le L n^4/(p^2 q).\quad}             \tag{3}
\]
This is **summed** over ratios, not an estimate of that
strength for each ratio followed by summing over all of them.
Cauchy reduces to four same-slot squares. Swapping horizontal
chords changes \(s,v\) to \(-s,-v\); reversing both changes
\(u,v,c\) to \(-u,-v,-c\) while keeping \(s\). These operations
only permute the tested ratios up to sign and allow use of
the two preassigned centres \(\pm c\). It suffices to anchor
the first slot.

Use capital letters for literal integer scores. Write the
two books as \((X,A,B_1,D)\) and \((X,A',B'_1,D')\). For
clarity \(B_1\) denotes one score, not the subalphabet \(B\).
Equality of the actual lag gives
\[
             a=A-A',\quad b=B_1-B'_1,\quad D-D'=a+b.
\]
If the two \(u\)'s agree, so do the shifts at a common
\(\tau\); the entire other book is determined by the anchor
and the chart. This contribution is bounded by (5) of the
preceding proof. Otherwise \(a\ne0\bmod q,\ b=\tau a\bmod q\).
The first book gives
\[
 (\tau-1)D-\tau B_1+A+\tau c=0\pmod q.
\]
In particular
\[
            q\mid P=b(D-B_1+c)-a(D-A).                            \tag{4}
\]

**Case \(P\ne0\) over the integers.** Before choosing \(q\)
there are at most \(Ln^4/p^2\) candidate sextuples. Indeed
\((A,A'),(B_1,D),(B'_1,D')\) are three nonzero true raw
\(p\)-row chords. The first two have at most \(Ln^2/p\)
choices each after the raw cap, and the last has prescribed
nonzero score difference. Now each polynomial-height nonzero
\(P\) admits at most \(L\) prime choices. At a given such
\(q\) the field ratio \(b/a\) is forced and the anchor is
recovered by
\[
                     X=(\tau A-B_1+\tau c)/(\tau-1)\pmod q .
\]
The single chart gives at most one actual choice. The mean
and then typical cost is \(\le Ln^4/(p^2 q)\).

**Case \(P=0\) over the integers.** Here one must not average
on (4). Instead use
\[
          (b-a)(D-B_1+c)=a(B_1-A-c).
\]
Its right side is nonzero: \(b\ne a\) since \(\tau\ne1\);
if the right side vanished, then \(B_1=A+c,\ D=A\),
contrary to internal properness. Choose \(A,A'\) in a common
raw row and \(B_1\) arbitrarily, at most \(Ln^3/p\) choices.
The divisors of the right side determine \(D,b\) with
multiplicity \(L\), then \(B'_1,D'\) follow. Now **restore**
the anchor as any actual member of the same raw row as
\(A\), at cost \(Ln/p\). The integer \(v=X-A-B_1+D\)
is required to be nonzero. Thus average on \(q\mid v\)
instead, again at price \(Ln^4/(p^2 q)\). The ratio is
unique for each admissible configuration and prime. Both
averages are taken on the original raw-capped set; no count
assumes a \(q\)-dependent choice was already fixed when the
prime was averaged. This proves (3) by Markov with subpower
slack.

## 4. A matching in a single true fibre

The contact estimate pays all cross-book repetitions in (1).
More generally, in a fibre with matching number at most \(D_0\),
the at most \(4D_0\) vertices of a maximal matching meet every
book. Therefore
\[
     |\mathcal R_{\tau,v}|^2
                   \le 4D_0\sum_X N_{\tau,v}(X)^2.
\]
The same bound with a constant change follows for a contact
condition given by a graph of maximum degree \(D_0\) between
roots of the two books, by \(2ab\le a^2+b^2\). The graph
can depend on \(\tau,v\). Since the weights are bounded, (3)
absorbs these absolute prices up to \(D_0\) of size (2)
by increasing its subpower denominator. This proves the
matching claim with the actual displacement unchanged.

**Next test.** The anchor determinant uses equality of one
literal score between books. Its nonzero case is not a second
divisor saving for two wholly disjoint books. To improve
the scalar exponent, test whether the genuine four-uniform
matchings just forced for the fixed zero-centre map can have
the required multiplicity at distinct typical primes without
a common root, and use the actual nonzero integer lag in the
exceptional algebraic case. No such upper is claimed here.
