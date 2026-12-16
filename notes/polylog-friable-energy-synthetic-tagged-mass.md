# Synthetic weighted singleton mass above the absolute threshold

2026-12-16 UTC. This is an **integer model with genuine smooth
score labels and prime marks**, but its **roots are not asserted
smooth**. It excludes an absolute argument using only the listed
structural constraints. It does not exclude same-coefficient
relative absorption or give a counterexample to the original task.

## 1. A CRT-labelled genuine grid

Let \(T\) tend to infinity, \(y=(\log T)^{3/2}\), and set
\(\lambda=.32,\ \sigma=.34,\ \delta=.005\).
Select pairwise coprime squarefree products \(\alpha,\beta,m\)
from three distinct fixed positive-width subbands of \([y/2,y]\),
in \([T^\lambda/y,T^\lambda]\) for \(\alpha,\beta\), and
\([T^\delta/y,T^\delta]\) for \(m\). Greedy initial products
supply them by the prime number theorem. Put \(P=2m^2\).
Let the odd prime \(r=101\), \(c=(r-1)/2\), and let \(F\) be
all base-\(r^3\) digit strings with \(d\) digits, each in
\([0,r-1]\), with \(r^{3d}=T^{\sigma+o(1)}\). Use \(f_0\)
with all digits \(c\). Put
\[
 G(u,v,f)=P(\alpha u+\beta v+\alpha\beta f),
 \qquad u\in[1,\lfloor\beta/64\rfloor],
 \quad v\in[1,\lfloor\alpha/64\rfloor].
\]

Write \(t_C=t_A+\Delta_C,\ t_D=t_A+\Delta_D\), and
\(t_B=t_A+\Delta_C+\Delta_D\). Fix the roles in disjoint
positive bands centered respectively at
\(t_A\sim.53T,\Delta_C\sim.08T,\Delta_D\sim.23T\);
choose narrow fixed-fraction boxes around these centers.
These choices separate the two relevant differences and the
relevant sum from every other difference or sum of role bands.
In particular for the relevant negative differences a marked
role \(A\) can occur only in the first physical slot, with
partner \(C\) or \(D\) respectively. Flipping a pair just changes
the sign chart and gives no new physical witness.

Choose CRT residues
\[
\begin{array}{lll}
 t_A\equiv m\pmod P,\\
 \Delta_C\equiv m^2+1\pmod P,&
 \Delta_C\equiv0\pmod\alpha,&
 \Delta_C\bmod\beta\ \text{a unit in a short arc above }\beta/4,\\
 \Delta_D\equiv m^2+1\pmod P,&
 \Delta_D\equiv0\pmod\beta,&
 \Delta_D\bmod\alpha\ \text{a unit in a short arc above }\alpha/4.
\end{array}
\]
The residues of \(t_A\) modulo \(\alpha,\beta\) are chosen
so that a fixed positive fraction of the allowed \(v,u\)
respectively have the \(A\)-coordinate residues in a short
arc within \((1/8,1/5)\) times their modulus. This follows by
a constant number of translations after pigeonholing images
of the injective progression in a fixed cover by short arcs.
The translated residues in \(C,B\) modulo \(\beta\), and
\(D,B\) modulo \(\alpha\), are in disjoint positive arcs
strictly below half their modulus. The short arcs contain
units by removing at most an \(O(\sum_{p\mid\alpha\beta}1/p)\)
fraction and \(O(\omega(\alpha\beta))\) endpoint errors.
Use the same exclusion for all role-root values, before the
next subsampling. It deletes \(o(T^\lambda)\) choices in
each coordinate, since at most two residues are forbidden
per prime in a coordinate and \(\sum_{p\mid\alpha\beta}1/p=o(1)\).

The CRT period \(P\alpha\beta=T^{.65+o(1)}\), and the full
fine width is \(T^{.99+o(1)}=o(T)\), so choose all translations
in their boxes and reserve \(T^{\Omega(1)}\) many simultaneous
period shifts of all roles. All unscaled roots are odd and
in \((T/2,T]\). Each \(p\mid m\) is a genuine valuation-one
prime on every root of role \(A\) and absent from the other
roles; no assertion is made about their remaining factors.

Take independent Bernoulli subsets \(U,V\) of the two
remaining coordinate domains with parameter
\(\theta=H^{-2/3}\), where \(H=\max(\alpha,\beta)\).
Their sizes \(M,N\) are \(T^{\lambda/3+o(1)}\) with
probability \(1-o(1)\). Roles \(B,C,D\) comprise the full
\(U\times V\times F\) grids at their respective anchors.
Role \(A\) has only a maximum matching of the two macro
coordinate sets, with the single fine level \(f_0\).
Thus one \(A\) point per matched row and column and
\(T^{2\lambda/3+\sigma/3+o(1)}\) roots in the whole stock.

## 2. Ordinary arbitrary-step progression cap

On any arithmetic progression of length \(K\), restrict to
the role's residue modulo \(P\) and divide by \(P\). The
remaining arbitrary integer step \(d_0\) has induced
\(q_\alpha=\alpha/(\alpha,d_0)\),
\(q_\beta=\beta/(\beta,d_0)\) and \(q=q_\alpha q_\beta\).
A cell \((u,v)\) has fine contribution
\(W\ll_r (1+K/q)^{1/3}\).
Indeed the indices landing in that residue class form a
literal progression of length \(O(1+K/q)\) in \(f\);
the base-\(r^3\) digit set has the \(K^{1/3}\) cap for
any step. To see the latter, write the step valuation as
\(e=v_r(\text{step})\), fix the lowest
\(\lfloor e/3\rfloor\) complete digits, and take the least
\(J\) with \(r^{3J-e}\ge K\).
The progression indices inject modulo \(r^{3J}\), and the
digit set has at most \(r^{J-\lfloor e/3\rfloor}=O_r(K^{1/3})\)
possible low residues. If \(J>d\), the same bound follows by
using the actual finite digit count, and zero-length cases
are trivial.

Cells inject modulo \(\alpha\beta\); at most
\(\min(K,H^2,q)\) cells can occur. A weighted row or
column has total at most
\(R\ll\min(K,H,q_\alpha\text{ or }q_\beta)W\), respectively;
write \(W_{\rm all}\le\min(K,H^2,q)W\) for total weight.
Weighted Bernoulli concentration, first over \(V\) and then
\(U\), bounds the selected weight by
\[
 O((\theta^2W_{\rm all}+\theta R+W)\log^2T).
\]
For clarity, the first step bounds the total through
\(V\) by \(O(\theta W_{\rm all}+R\log T)\), and every
remaining row by \(O(\theta R+W\log T)\). Apply again
to the row weights. Each failure can be made \(T^{-C}\)
for arbitrary fixed \(C\) by changing constants; union
over all relevant integer APs of polynomial length in
a box of polynomial height. If \(q\ge K\) then \(W=O(1)\)
and each term is \(O(K^{1/3})\). If \(q<K\), use
\(\theta^2\min(H^2,q)q^{-1/3}\le1\) and
\(\theta\min(H,q_\alpha)q^{-1/3}\le1\) (likewise for
\(q_\beta\)); these follow by separating \(q\) at \(H^2\)
and \(q_\alpha\) at \(H\). Larger progressions can be
truncated to the span of the stock. Thus the union, and
in particular the matching substock, obeys the genuine
\(K^{1/3}T^{o(1)}\) bound for every ordinary AP.

With the same high probability all nontrivial prescribed
sums and differences of \(U\), or of \(V\), have \(O(\log T)\)
representations. For a fixed sum or nonzero difference
their unoriented graph has degree at most two; split into
a bounded number of matchings and apply Bernoulli
concentration separately. Treat a diagonal of a sum
separately (at most one). At zero difference the
representation count is the set size.

## 3. The three actual singleton readings

Take a matching point \((u_i,v_i)\) of \(A\), a row
\(u_k\ne u_i\) and column \(v_\ell\ne v_i\).
Use the literal rectangle
\[
 A=(u_i,v_i,f_0),\quad B=(u_k,v_\ell,f_B),\quad
 C=(u_k,v_i,f_C),\quad D=(u_i,v_\ell,f_D),
 \qquad f_B=f_C+f_D-f_0\quad\hbox{digitwise}.
\]
Letters here denote the real role-root value after adding
its respective \(t\)-anchor. It satisfies \(A+B=C+D\)
exactly, with \(\alpha\mid A-C,\ \beta\mid A-D\),
all four roots units at the two selected moduli.
There are \(t_r^d\) fine choices, where
\(t_r=r^2-c(c+1)=7651\).

A residue orbit in this construction may choose its sign
**independently at each prime**. Global arcs do not alone
exclude that. In the literal \(h=A-C\) reading a candidate
marked role \(A\) must have its row coordinate residue
modulo each \(q\mid\beta\) in
\(\{a_i,-(a_k+\Delta_C)\}\), where
\(a_i,a_k\) are the corresponding \(A\)-role residues
modulo \(\beta\). For a new row \(u'\ne u_i,u_k\)
there are at most \(2^{\omega(\beta)}=T^{o(1)}\)
possible positions per pair \((u_i,u_k)\).
The expected number of sampled bad pairs with a third
sampled position is \(O(H^2T^{o(1)}\theta^3)=o(M^2)\).
The case \(u'=u_k\) as marked first root requires
\(a_i\equiv a_k\pmod{\beta/g_k}\) with
\(g_k=(\beta,2a_k+\Delta_C)\). For fixed \(k\)
this leaves \(O(g_k)\) positions in the original domain.
Since the affine map in \(u_k\) is invertible modulo
\(\beta\) and \(\beta\) is odd,
\(\sum_k g_k\ll\beta\tau(\beta)\) by divisor expansion.
Thus its sampled distinct-index pairs are also negligible.
The remaining \(u'=u_i\) is the unique **actual** marked
macro point in that row, with its one fine center and unique
real partner for the chosen \(h\). The role separation
excludes a marked second slot at this signed score; reversing
the sign and slots describes the same physical pair.

For the other difference interchange \(\alpha,\beta\)
and the coordinates. In the sum reading use the orbit
\(\{a_i,a_k+\Delta_C\}\) modulo the prime factors of
\(\beta\), and the analogous orbit for the column.
Third rows or columns are dealt with by the same sampled
triples bound. The case \(u'=u_k\ne u_i\) would force
\(a_k=a_i\pmod\beta\) because \(\Delta_C\) is a unit at
each prime, impossible by the injective coordinate map.
Thus both possible marked slots in the sum reading refer
to the same physical matched point and the same partner.
There is one marked physical carrier in each exact
strict-labelled class after the negligible trims.
The trims cost \(o(1)\) of the original source mass
regardless of the chosen macro matching: each bad
sampled pair destroys at most all choices of the free
opposite coordinate.

These classes are nevertheless genuinely hot with unmarked
books: at the sum, hold the two macro slots and use all
compatible fine complementary values; at either signed
difference, the opposite macro index can vary while
respecting the prescribed literal difference by using
a common macro index pair, and the fine indices vary
at the original fine difference. A central fine sum or
difference in the constructed source has at least
\((c+1)^d\) actual representations, by its digitwise
central range. All retaining strict unit guards hold on
the whole stock by construction. Optional upper
calibration for the raw difference rows follows after
discarding only \(O(1)\) opposite macro choices per
anchor when their residue matches a role-constant zero
difference, using the uniform nonzero U/V multiplicities.
No population of fictitious residues is used.

## 4. Simultaneous primitivity and mass

Translate all anchors by a common \(jP\alpha\beta\)
through the reserved interval. For any chosen source
word, and for any chosen comparison word built as an
unmarked \(B\)-only genuine rectangle, the primitive
condition excludes at most two residues in \(j\) at
each prime of their two actual gcd histories.
Only odd primes outside \(P\alpha\beta\) matter: at
the other primes every role root is a unit except for
the marked primes, where a proper source contains both
\(A\) and unmarked roles. The possible odd primes lie
in divisors of fixed nonzero score gaps. CRT
inclusion-exclusion gives a fraction
\(\prod(1-b_q/q)=T^{-o(1)}\) with at most
\(O(3^{\omega(\text{product of histories})})=T^{o(1)}\)
end error in the polynomial translation room.
Average the product of the two primitive counts to
choose a single shift where both counts retain
\(T^{-o(1)}\) fractions. Multiplying all roots by two
then gives a genuine even dyad with these primitive
halves and still legal cutoff labels.

The source count is \(T^{\lambda+o(1)}t_r^d\).
The selected **joint two-coefficient** weight is
\(J_a(\alpha)J_a(\beta)=T^{2a\lambda+o(1)}\), so the
absolute bad mass exponent at \(a=.334\) is
\[
 \lambda(1+2a)+\sigma\log_{r^3}(t_r)
   > .7533 > .748 ,
 \qquad \alpha\beta\le T^{.64}.
\]
Every source has \(\asymp\log T/\log\log T\) genuine
private valuation-one marks. This is not a lower bound
for a potential counting only the maximum of single
unit-score labels.

For the relative comparison, the unmarked \(B\)-only
grid supplies the same joint strict coefficient on
\(M^2N^2 E_F T^{-o(1)}\) primitive words via genuine
macro rectangles and fine equal sums, where
\(E_F=((2r^3+r)/3)^d\). Distinct macro row and column
indices suffice for properness. An upper of the same
order up to subpowers follows for all roles from
their true sums: modulo \(\alpha\beta\) fixes the two
macro sums uniquely in their ranges, and their
fourth norms factor through the two exact macro
energies and the fine energy. Mixed translated role
norms are bounded by Hölder. On the other hand any
tagged word must fix an \(A\)-point. The three
remaining macro choices are bounded by
\(O(MN T^{o(1)})\) using the exact sum/difference
representation bounds (the zero-difference branch
costs at most one full set size). The three fine
variables have at most \(t_r^d\) choices at a
prescribed signed sum since digit ranges are
strictly smaller than the base, and the largest
one-digit three-variable multiplicity is \(t_r\).
Hence the selected coefficient tagged fraction is
\(T^{-\lambda/3+o(1)}t_r^d/E_F\), approximately
\(T^{-.217+o(1)}\). The exhibited tail is large in
absolute weighted exponent, but **small relative to
this same genuinely weighted denominator**. It cannot
falsify a relative absorption of these same classes,
and no full root smoothness or closure is asserted.

[Exact fine digit constants and exponent inequalities](https://github.com/Su-long-ai/math/actions/runs/49742336903/job/153233722482) are tested by integer arithmetic. The grid construction and probability estimates are their own proof, not a simulation assertion.

## Appendix. Single-label source obstruction at \(a_1=.270\)

This is a different model. It tests the *aligned input macro
supply* in the genuine single-label transfer, not an artificial
projected norm diagonal.

Let \(T=4n,\ n=2^m\), and \(I=(2n+n/8,2n+n/6)\).
Choose two common coprime, odd, squarefree actual
\(y\)-smooth numbers \(A_0,B_0\in[T^\rho,yT^\rho]\),
\(\rho=.008\), each a product of primes in a disjoint
fixed top bank. Take odd \(x\) in \(I\) with
\(x\equiv0\pmod{A_0},\ x+n\equiv0\pmod{B_0}\);
the CRT progression has \(H=T^{1-2\rho+o(1)}\) terms.
A fixed positive proportion of these \(x\) have both
\(x,x+n\) squarefree. For \(p\mid A_0 B_0\) there is
at most one forbidden progression residue modulo \(p\)
for an additional \(p\) in the assigned root, total
\(o(1)\) in density because the primes are in the top
bank; \(p=2\) does not occur. Any other odd \(p\le\sqrt T\)
forbids at most two residues modulo \(p^2\), costing
at most \(2\sum_{k\ge3}k^{-2}+O(\sqrt T/H)<1-o(1)\).
The uniform distribution over the resulting eligible
set has atom \(O(1/H)\).

Sample \(N=\lfloor T^{.243}\rfloor\) such \(x\)'s
independently. By fixing all but a variable with a
nonzero coefficient, the first moment of repetitions
or nontrivial Sidon sum collisions is \(O(N^4/H)=o(1)\).
Any progression with \(J\) terms has sample mean
\(O(NJ/H)\le T^{.243+2\rho-1/3+o(1)}J^{1/3}\).
By a Chernoff bound and union over polynomially many
relevant APs, the sample \(X\) satisfies the same true
\(J^{1/3}T^{o(1)}\) cap, simultaneously for all
ordinary APs; so does \(X\cup(X+n)\). Its bare energy
is \(O(N^2)\), since its three sum bands are disjoint
and \(X\) is Sidon. Both bands lie in the genuine
dyad. Roots are squarefree, but their **full** prime
factor cutoff is not claimed.

For \(i\ne j\) the exact words
\((x_i+n,x_j;x_i,x_j+n)\) are proper and primitive:
\((x_i,x_i+n)=1\). The native score \(n\) is a true
strict smooth label, all roots being odd. This native
row has \(N\) actual books. Its coefficient
\(J_{a_1}(n)=(1-2^{-a_1})n^{a_1}\) gives source
weighted mass \(\gg T^{.486+.270}=T^{.756}\).
In either alternative literal chart, the actual
common score is, up to sign, \(x_i-x_j\) or
\(x_i+x_j+n\). The signed books at the small difference
can only be mixed signs within one band; Sidon
gives the low pair and its high translate, and slot
reversals. The residues \(x_i\bmod n\)
lie in \((n/8,n/6)\), disjoint from their negatives,
so a fixed **aligned** residue class has only the
two genuine books, with first roots (up to common
sign) \(x_i,x_i+n\) or their \(j\) counterparts.
For the mixed-band sum, only positive mixed-band
books contribute; Sidon and the two distinct
residue classes again give exactly these two
possibilities in the chosen aligned class.
Their first roots have gcd one. Thus no actual
nontrivial shared-\(A\) mark can be created in
either aligned class. Nonetheless both books have
available actual macros in the sum chart, one
divisible by the full \(A_0\) and the other by the
full \(B_0\) in the first slot; the partner is
a unit on that macro because it is congruent to
\(\pm n\) there. This model excludes deriving
initial macromark supply from native heat,
squarefreeness, genuine outside-score availability
and ordinary AP cap alone. It does not exclude any
stronger statement using complete root smoothness.
