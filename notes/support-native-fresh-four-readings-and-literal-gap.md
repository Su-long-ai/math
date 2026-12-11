# Fresh same-prime readings on the actual positive native rectangle

This applies to the same physical output, old prime, old angle, bin
assignments, and nonnegative angularly positive weights as
[the native source, §4](https://github.com/Su-long-ai/math/blob/d66b2641/checkpoints/original-early-colorful-native-signed-sixteen-root-rectangles.md).
It neither proves an unrestricted upper nor replaces its signed
output by an independent source. Abbreviate the superlinear fresh
prime size by $Q_f$, the genuine column dyad by $Q$, and write
\[
 S=\lambda T/(nP^2t^{15}).
\]
The actual normalization is at least $SQ^2/L$. All upper bounds
written with $S$ allow the same subpower factor $L$ as the source.
Take the original first-row lower head $x$ fixed.
The two lower row scores are $u,v$, both upper row scores are
$u+c,v+c$, and $k=v-u$; both $p\mid c,k$ at the fixed *old* prime.
The two lower column scores are $y,z$. The subsequent fresh bank is
independent of the actual positive weighted law $\mu$.

## 1. Exact asymmetric barriers for the two literal lag directions

The lower score $v$ fixes the old residue and therefore fixes the
mate of $x$ in the first lower pair, by old-prime score injectivity.
It fixes $u$ and hence $k=v-u$ as literal integers. Let $N_v$ be the
size of the support of the true exact $v$; the two named actual
root bins give $N_v\ll n^2/t^2$. For **every** fresh modulus $q$,
\[
 |\operatorname{supp}(v,k,y,z\bmod q)|\le N_vq^2.
\]
For $q\asymp n^{1+b}$ and any fixed $b>0$, this prohibits a literal
$q^{4-o(1)}$ four-coordinate conclusion using $k$ in this pinned
old-prime frame. No constructed signs, deletion, or alternate phase
enter this upper. With fixed exact $v$ the row admits at most $Ln$
physical completions; thus the average conditional collision
probability of $c$ given exact $v$ is at least $(Ln)^{-1}$, even
before folding. A triangular proof that insists on revealing the
*entire integer* $v$ before testing $c$ cannot produce the superlinear
$(1/q)$ conditional collision bound of the old three-coordinate proof.
This obstruction does not apply after conditioning on $v\bmod q$ only.

## 2. Genuine superlinear four-dimensional volume with one affine row read

For each actual row the path $u,v,c$ has at most $n$ true candidates
at each step: the mate of $x$, a binary pair in residue $u\bmod p$,
and then a binary pair of score $v+c$ in the same residue. The
integer labels are at polynomial height. For a sampled actual row,
averaged over the fresh bank, the probability that any one of these
three successive true choices has an alternative in its prefix
with the same fresh residue is $\ll Ln/Q_f$, by the prime-divisor
bound and a union bound over the at-most-$n$ alternatives. Remove
these ambiguous paths separately for each $q$. The unnormalized
remaining law is supported on row residue triples which recover
the exact row triple $(u,v,c)$; each has mass at most $L/S$,
because the three exact scores recover the actual row up to $L$
lifts and there are at most $LQ^2$ column weight.

Let $\xi$ be an integer in $[1,\lfloor Q_f\rfloor]$. Use the
four-coordinate literal evaluation $(v,c+\xi u,y,z)\pmod q$.
For fixed $q$, if two *different* surviving row residue triples
have equal $v$, different $u$ allows exactly one residue choice of
$\xi$ to make the added readings equal; equal $u$ and different
$c$ allows none. The uniform integer choice of $\xi$ above is
$O(1/Q_f)$-spread modulo every $q$ in the window. Thus the mean
collision of the two-dimensional row reading is at most
\[
 L/S+(L/Q_f)\operatorname{Coll}(v\bmod q).
\]
Averaging over $q$ and using the original $v$ bound gives
$\ll L/Q_f^2$ if $S\gg Q_f^2$ with the necessary fixed-power
slack. For the columns, conditioning on this coarsened row
reading and then on the first column residue cannot increase the
averaged conditional collision compared to knowing respectively
the physical row and the physical row plus first column. This is
convexity of squared norm; it applies also to the surviving
subprobability, since its thinning only uses the physical row
and for each exact physical row keeps the original column law.

For any $J$ arbitrary four-coordinate cells chosen after $q,\xi$,
Hölder on records, then over $q,\xi$, yields average captured
mass
\[
 \ll L\{n/Q_f+(J/Q_f^4)^{1/4}\}.
\]
Indeed a sampled atom factors into the probability of the
two-dimensional row read and the two one-dimensional conditional
probabilities; their mean squared-atom probabilities, averaged on
true records and the parameters, are respectively
$O(L/Q_f^2),O(L/Q_f),O(L/Q_f)$. Raising their product to the
$1/3$ power and applying Hölder gives an $L^{4/3}$ histogram bound
and then the displayed $J$ estimate. A common integer $\xi$ can
be chosen by averaging over its finite set once, before choosing
the fresh prime. In particular a fixed such $\xi$ gives joint
support $q^{4-o(1)}$ on almost all fresh primes (choose a slowly
vanishing exponent to absorb the subpower estimates). No privileged
choice $\xi=0$, and no fixed small integer window for $\xi$, follows.

The first coordinate can in fact be any of the true whole scores
$B=V,U+C,V+C$. Fixing its actual value determines $r$ and hence $U$;
one other binary pair can be chosen in the old residue in at most
$n$ ways, and the rest are exact. Thus its marginal has the same
$Ln/S$ atom bound as $V$. For any fixed pair of integral readings
$A_0,A_1$ with $(B,A_0,A_1)$ a nonsingular linear change of the row
triple, the same argument gives four-dimensional volume in
$(B,A_0+\xi A_1,Y,Z)$, after dropping the finitely many bad determinant
primes. One integer $\xi$ and almost all the same fresh primes can
cover any *fixed finite collection* of these charts, by averaging the
sum of the bad masses and taking a finite union. This does not assert
all orderings for an arbitrary fixed $\xi$.

The estimates are uniform on the stated physical head lower bounds.
Thus if several eligible old configurations are themselves sampled
with any pre-fresh original probability, average over that configuration
as well. One common integer $\xi$ and one common actual fresh prime
$q$ then work (by Markov, with a smaller fixed saving) for all but a power-small fraction of that
**weighted** old population, with the appropriate menu thresholds and
fixed-power slack. The old prime, angle, and actual roots remain those
of each configuration. This is Fubini on the positive ledgers, not a
union assertion for every head, and it does not make different old
angles equal.

## 3. Literal $c$ gives a quantitative improvement at a superlinear prime

Keep precisely $(c,v,y,z)$, with no affine correction. For a
sampled $v$, the number of **different exact** $v'$ in its fresh
residue, using the actual $N_v$ support, averages at most
$LN_v/Q_f$. Given $H\ge1$, discard the choices at which this
number plus one exceeds $H(1+LN_v/Q_f)$, at averaged cost
$O(1/H)$. Intersect the good row paths from §2. Given
$(c\bmod q,v\bmod q)$, each eligible integer $v$ determines $u$,
and then at most one integer $c$ survives, by its good path.
The mass of a coarsened literal row cell is therefore at most
\[
 \frac{LH}{S}(1+N_v/Q_f).
\]
The two column conditional distributions, after the physical row
and after the physical row plus first column, have averaged
sampled-residue atom at most $L/Q_f$. They obey the same bounds
after coarsening to the *literal row read* and then to that read
and the first column residue. Charge at most $L/H$ at each step
for these two coarsened conditional atoms exceeding $H/Q_f$.
They can be tested on the surviving row law before either
$q$-dependent column deletion. This does not renew the
divisor argument after selecting a new column mask.
A remaining atom of the four readings has mass at most
$LH^3(1+N_v/Q_f)/(SQ_f^2)$. Balancing $H$ proves that any $J$
arbitrary late literal four-coordinate cells have average
capture
\[
 \ll L\left\{n/Q_f+
    \left(\frac{J(1+N_v/Q_f)}{S Q_f^2}\right)^{1/4}\right\}. \tag{1}
\]
This is superlinear and not just an avoidance theorem for
bounded-degree surfaces. In the ordinary range
$Q_f=n^{1+b}$, and $S=n^{2+D-15a}/L$, the natural cap
$N_v\ll n^2/t^2$ gives at least $Q_f^3 n^{D-13a-o(1)}$ joint
cells when the stated slacks hold. It does not prove a literal
$q^{4-o(1)}$ bound at every such scale.

One can see exactly what remains by expanding the collision
of the row projection $(v,c)\bmod q$ for two true independent
weighted rows. The part with $\Delta v=0$ costs at most
$L/S+(L/Q_f)\max_v\mu(v)$, by charging divisors of nonzero
$\Delta c$; with the source slack this is below $Q_f^{-2}$.
The unresolved all-pairs part includes nonzero $\Delta v,\Delta c$
and asks for a stronger common-divisor saving on those genuine
integer differences than the $O(1)$ charge for one fresh prime.
The exact row/path recovery alone gives no such saving.

The same proof covers any actual whole row binary score
$B\in\{V,U+C,V+C\}$ together with a bounded integral linear
row reading $W$ for which $(U,B,W)$ has nonzero determinant.
Omit the finitely many primes dividing this determinant. The exact
$B$ gives its old residue and hence $U$; then $B,W\bmod q$ determine
the entire good row *residue* triple. Replace $N_v$ by the actual
support size of $B$ (again $\ll n^2/t^2$). In particular
$(V+C,K,Y,Z)$ has the same literal partial-volume bound, using the
*upper* score of the other row, even though $(V,K,Y,Z)$ in §1 has
a fixed-power support deficit. Exact phase $k$ is unchanged. If
$(U,B,W)$ has rank two, then $W$ is a rational linear combination
of $U,B$, and the exact $B$ alone gives both readings; in this
degenerate chart the same cardinality obstruction as §1 applies.
The impossibility is therefore tied to the actual head and the
particular row score being read, not to the symbol $K$ in every recut.


Two extra parts of that collision can be separated exactly. First,
the part $\Delta c=0,\Delta v\ne0$ costs at most
$LQ/(SQ_f)$ (charge the fresh prime to $\Delta v$ and use the
fixed-$c$ physical row bound proved in §4). At the natural dyad
this is close to, but generally larger than, $Q_f^{-2}$ at
superlinear $q$.

Second, restrict to both nonzero differences and to two rows
coalescing in the *good path* subprobability. If they share any
other original physical root besides the pinned head, their entire
contribution to the averaged row collision is
\[
                  \ll L n/(S Q_f).
\]
To see this, freeze one complete true row $R$. For each choice of
one of its finitely many roots other than the pinned head, place
it in one of the four chords of the other row $R'$:

- In the second lower chord, there are at most $n$ exact $v'$.
  The nonzero $\Delta v$ names at most $L$ fresh primes. Given
  $v'$ its old residue reads $u'$, and then the good $c'$ path
  gives at most one choice at the captured fresh residue.
- In the second upper chord, there are at most $n$ exact
  $w'=v'+c'$. If $w'=v+c$ exactly, it would give $u'=u$ in the
  old residue, and the good $v$ path would force $v'=v$;
  this is excluded. Otherwise the nonzero $\Delta w$ names
  the fresh primes. Knowing $w'$ reads $u'$ in the old residue,
  then the good $v'$ path at the captured residue fixes $v',c'$.
- In the first upper chord, there are at most $n$ exact
  $u'+c'$. This exact score reads both $u'$ and $c'$ using the
  old residue. The nonzero $\Delta c$ names the fresh primes,
  and the good $v'$ path then recovers the row triple.
- If it is the mate of the pinned head in the first lower
  chord, it fixes $u'$ and its old residue. Enumerate at most
  $n$ exact $v'$ in that old residue; $\Delta v$ names the
  fresh primes and the good $c'$ path finishes.

For each named prime and integer candidate there is at most
one complete *exact score triple* and hence original marginal
mass at most $L/S$. Average over the genuine first row. This
argument uses the actual other three chords, not hypothetical
new rows. At $S\gg nQ_f$ it is smaller than the desired
$Q_f^{-2}$ scale. Therefore the unresolved simultaneous
nonzero-difference collision lives on two rows with **fifteen
distinct raw roots**, sharing only the prescribed head, and
necessarily in different old residues. The $\Delta c=0$ part
is separate, as above.

## 4. Literal four-dimensional sublinear regime by reading $c$ first

There is a different genuine case where full four-dimensional
literal volume follows without any new gcd estimate. At fixed
$c$ the possible first mates give **distinct** residues $u\bmod p$.
Once such a mate is chosen, the first upper pair is fixed to $L$
choices, and the number of second rows is at most $q_{c,r}$ in
its residue. Summing over these distinct $r$ shows the exact
single-head row cap is $LQ$, not $Ln^2$. Hence
$\max_c\mu(c)\le LQ/S$. For fixed exact $(c,v)$ there are at
most $L$ physical row lifts. If $N_c$ is the number of retained
$c$ at this same old prime, then
$\mathbf E_c\max_v\mu(v\mid c)\le LN_c/S$.
A typical old prime has
$\sum_{c\ne0:p\mid c}q_c^{\rm full}\le Ln^4/P$ by exact
integer divisors, so $N_c\le Ln^4/(PQ)$ on the actual $Q$-dyad.
This last upper may simply be included explicitly if the chosen old
prime is not already known typical.

Consequently the successive actual collision estimates in
the order $(c,v,y,z)$ reach full $1/Q_f$ (up to $L$) provided
\[
 Q_f \ll L^{-1}\min\{S/Q,\ SPQ/n^4,\ \lambda Q/t^8\}.
\]
Use the two physical column histories as before. Four-step
Hölder then gives $L(J/Q_f^4)^{1/5}$ for late arbitrary menus.
For example, if the actual selected dyad is of natural size
$Q=n^{1+\delta+o(1)}$, near-full, this gives exponents below
$\min\{1-2\sigma-15a,\ 2\delta-\sigma-15a\}$ for $Q_f$, with
fixed-power slack. For $\delta>1/2$ and small $\sigma,a$ it can
approach the linear scale from below. It does not force that
actual dyad or replace the superlinear estimate (1).

## 5. Unconditionally escape prescribed bounded-degree surfaces in five coordinates

At fixed head and old prime, a nonzero rational polynomial
$F(U,V,C)$ of fixed degree $d$ can hold on at most $L_dn^2$ physical
rows. For at most $d$ exact $u$ its specialization is zero in
$(V,C)$, after inspecting a nonzero coefficient; for each such
$u$ there are at most $n^2$ choices by old-residue pair counts.
Otherwise there are at most $d$ exceptional $v$ making the polynomial
zero in $C$, and each other $v$ gives at most $d$ choices of $c$.
There are at most $n$ true $u$, at most $n$ true $v,c$ after the
corresponding prefix, and $L$ physical row lifts per exact triple.
The same argument bounds any polynomial in $(V,C)$ or $(V,K)$
via substitution $K=V-U$.

For each fresh $q$ allow any nonzero polynomial of degree $\le d$
in $(V,C,K,Y,Z)$ after seeing $q$. In the row variables take the
degree-$d$ monomial evaluation vectors of actual rows. On a heavy
modular zero set at mass $h_q$, one greedily finds
$m={d+3\choose3}$ independent vectors over the rationals: any
proper previously generated span, via a nonzero rational linear
form on the monomials, contains at most $L_dn^2/S$ original row mass.
When $h_q\ge2L_dn^2/S$, the set of such length-$m$ samples has
weight $\gg_d h_q^m$. Its evaluation determinant is a nonzero
integer of polynomial height, but is zero modulo $q$, so each
exact sample is eligible at only $O_d(1)$ fresh primes.
Averaging gives row mass $\ll L_d(n^2/S+Q_f^{-1/m})$ for arbitrary
late row polynomials. To incorporate the two column coordinates,
take a nonzero coefficient in $Z$, then one in $Y$, and exclude
its row-polynomial zeros by this argument. Nonexceptional successive
column stages use the original $d$-menu bounds. Add the failure
probabilities without conditioning on success at previous stages.
This proves power-small capture by any such five-coordinate
surface, which is compatible with the literal four-coordinate
deficit of §1.

## Finite original replay

[GitHub Actions 48856528834, job 150235672858](https://github.com/Su-long-ai/math/actions/runs/48856528834/job/150235672858)
replays 156 actual private rectangles in the pure cubic alphabet
$48[1,48]$ at $p=59$, fixed first lower head $48$, always on a
nonzero smooth original residue. It keeps the genuine four-score
weights $|\widehat G(s)/r_4(s)|^2$ in a true near-full arc
(their common normalization cancels). A finite numerical
quadrature computes the weights; positivity is also guaranteed
by the exact positive sinc integral for all score differences
on the chosen sufficiently short centered arc. Raw equality,
all sixteen distinct actual roots, old-score injectivity,
readings, and congruence checks are exact integer arithmetic.

The run checks 1,727 retained rectangle/prime path replays and
averages 1,053 actual field shears in the exact collision identity
$\mathbf E_\xi \operatorname{Coll}(V,C+\xi U)
=\operatorname{Coll}(U,V,C)+
(\operatorname{Coll}(V)-\operatorname{Coll}(U,V))/q$.
There are 23 genuine rectangle/prime instances with a different
good row path aliasing at the *literal* pair $(V,C)$ and with
both integer differences nonzero. Such aliases necessarily
cross **different old residues**: same old residue gives same
exact $u$, and good path recovery would then prohibit two
different exact $v$ in the same fresh residue. This is a
countercheck to exact literal decoding, not an asymptotic
counterexample to near-full fresh volume or to the main bound.

The [expanded exact witness log](https://github.com/Su-long-ai/math/actions/runs/48857006349/job/150237382151)
includes the fresh prime $q=71>48$: the two original nonzero
old residues are $5,30\bmod59$, the two actual $v$ values are
$9775116288,1420554240$, and the actual $c$ values are
$2512097280,6681526272$. Both differences are nonzero, $71$
divides the first, and $59\cdot71$ divides the second.
The triples unambiguously recover in their row paths at $71$,
but the uncorrected $(v,c)$ residue cell identifies them.

A [second GitHub Actions check](https://github.com/Su-long-ai/math/actions/runs/48857866102/job/150240432459)
gives a stronger **complete literal four-reading alias**. Take
the true critical-height alphabet $A=80[1,80]$ ($n=80$,
$M=6400$), $f(x)=x^3$, old $p=83$, fresh $q=107$, common
first-lower head $80$, and nonzero true old residues $46,14$.
In the order first row lower/upper, second row lower/upper,
first column lower/upper, second column lower/upper, the 16
ordered roots in each of the two verified rectangles are:
\[
\begin{split}
R_0:\;&(80,960),(3520,4400),(3600,5520),(4320,6400),\\
     &(240,1280),(2000,4960),(560,2160),(2800,4880);\\
R_1:\;&(80,4560),(400,4640),(1760,5760),(3440,5440),\\
     &(320,2320),(960,2560),(720,800),(1360,1520).
\end{split}
\]
Every rectangle contains sixteen distinct original roots and
four distinct original edge scores; the two row recuts together
have fifteen distinct roots, with only the prescribed head shared.
Their distinct exact $(v,c,y,z)$ nevertheless agree coordinate by
coordinate modulo $107$. Indeed the corresponding true tuples are
\[
\begin{split}
 &(214852608000,\ 127912960000,\ 2110976000,\ 10253312000),\\
 &(196554752000,\ \phantom{00}5142016000,\ 12519936000,\phantom{00}885248000).
\end{split}
\]
Both row paths recover their full exact triples when the third
row reading is supplied. The same short actual symmetric near-full
arc gives positive real original Fourier coefficients and at a
common nonzero angle both signed row terms have positive real part.
This is a counterexample to *deterministic exact* decoding from
the four literal fresh readings, even after observing both actual
columns and despite row privacy. The scaled complete alphabet is a
genuine $n^{5+o(1)}$ eighth-moment endpoint, not a hypothetical fixed
power excess. No typical-bank obstruction is inferred from this
single actual $(p,q)$.
