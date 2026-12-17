# Actual auxiliary menu moments and a shifted two-edge sum

17 December 2026 UTC. **Unconditional weighted pruning and
upper bounds on specified sectors, not a proof of S01.**
The [fixed-factor two-edge box](polylog-friable-energy-private-path-factors.md)
does not immediately sum over all independent auxiliary factors.
Here the factors are summed inside two true transpositions.
The first rules out concentration of a rich background row on a
small moderate factor menu even if that menu adapts to the path.
The second gives an all-menu power saving for a genuine
cross-witness overlap sector at an internal meeting vertex.
Neither conclusion replaces the upper for general independent
low-overlap witnesses.

Use the shared near-critical bin and genuine high-root marking.
Write \(S(H)\) for the squarefree real smooth stock,
\(\mathcal E=E_T\ge T^\beta\), and
\(E_H\le\mathcal E(H/T)^\beta\) with the cutoff frozen.
The marks \(C,D\) are coprime, \(v_i=\log_T C,\log_T D\),
\(v=v_C+v_D\le3\rho+o(1)\), and \(t\le v-2\rho+o(1)\).
Here \(\rho\to1/12,\ \beta\to3/4,\ \rho<b_*=\beta-2/3\).
At each retained intercept \(b\) the actual high small-gcd
background count, denoted \(r_0(b)\), is at least
\(K=T^{b_*-\varepsilon}\). Its witnesses are real
\(CD\)-units from the unmarked stock. The first two
marked stocks have their actual native factors and all
physical root restrictions from previous notes.
All statements about strict exponents allow fixed
slack and sufficiently small near-critical errors.

## 1. A genuine average over the whole moderate factor library

For actual smooth divisors \(d,e\), let
\(R_{d,e}(b)=r_{dS(T/d),\,eS(T/e)}(b)\).
These are full upper stocks; actual selected witness pairs
can subsequently be bounded by their positive counts.
For dyadic size bins \(d\asymp T^a,e\asymp T^c\), put
\(p=a+c\). With \((n)_2=n(n-1)\), one has
\[
 \mathscr D_p
 :=\sum_{d,e}\sum_b (R_{d,e}(b))_2
 \ll \mathcal E\,T^{-p(\beta-1/3)/2+o(1)}.                   \tag{1}
\]
A fixed \(p\)-range can be summed at polylogarithmic cost
over the separate dyadic size bins. In particular the
left side includes *every* smooth divisor pair in the
scale range, not just a chosen menu. Coprimality of \(d,e\)
may be imposed on the left but is not needed for the upper.

In fact, two **distinct** true witnesses with the same
\(b\) have a true nonzero common displacement \(h_0\)
of their two endpoints. Conversely the two such
shortened rows give the exact identity
\[
 \mathscr D_p=\sum_{d,e}\sum_{\substack{h_0\ne0\\d,e\mid h_0}}
    r_{S(T/d)}(h_0/d)\,r_{S(T/e)}(h_0/e).
\]
Cauchy over the displayed ledger and the divisor bound
on the opposite label at each genuine nonzero \(h_0\)
give \(T^{o(1)}(\sum_d E_{T/d}\sum_e E_{T/e})^{1/2}\).
The true height envelope and the ordinary smooth divisor
cardinalities prove (1). The point diagonal is **exactly**
removed before doing the sum; retaining it would charge
the full \(T^{2/3+o(1)}\) root-pair size in place of the
power saving. This is a menu average by transposition,
not a multiplicity benefit from giving a single root
many prime factorizations.

**Adaptive menu compression is paid in the original word law.**
For a fixed retained label pair, call a rich color compressible
if, for some menu of at most \(T^\mu\) actual divisor pairs
at scale \(p\), at least \(T^{-\eta}r_0(b)\) of its genuine
background witnesses can be assigned such a pair. A factor
assignment is actual divisibility on the two roots, and the
menu can depend on the whole path, or even be selected after
seeing the witnesses. Count each selected actual witness
only once in the assignment. If \(\mu+\eta<b_*-\varepsilon\)
with fixed slack, Cauchy on that menu gives
\[
 \sum_{d,e}(R_{d,e}(b))_2
          \gg T^{-\mu-2\eta} r_0(b)^2
\]
for each compressible \(b\); the linear term is negligible.
This inequality holds for the **same global ledger** (1)
even though the certifying menu changes with \(b\).
Consequently
\[
 \sum_{b\ {\rm compressible}} r_0(b)^2
    \ll \mathcal E\,T^{\mu+2\eta-p(\beta-1/3)/2+o(1)}.
\]
For the actual marked intercept occupation \(n_b\),
\(\sum_b n_b^2\le(E_U E_V)^{1/2}
 \le\mathcal E(CD)^{-\beta/2}\).
Apply Cauchy in the original marked word
\(\sum_b n_b r_0(b)\), *before* the later nonzero-\(h\)
Cauchy step. The compressible part is power-small when
\[
        \mu+2\eta<
              p(\beta-1/3)/2+\beta v/2-2t .                 \tag{2}
\]
The subtraction of the ordinary receiver diagonal is then
exactly as before. By \(t\le v-2\rho\) the right side of
(2) is minimized at the largest \(v\). At \(p=4/5\) the
limiting worst value is \(3/32>1/12\). Thus on the remaining
original positive mass, genuine moderate factor choices
cannot concentrate a fixed-power fraction of the background
witnesses on menus appreciably smaller than \(T^{1/12}\).
Large fresh product in the preceding note permits such
moderate-scale actual factors by greedy truncation;
no assumed representativity of a preset factor bank is
needed. This is a **lower constraint on menu spread**,
not a claim that a small numerical cover suffices for the
fixed-factor CRT upper.

**A sharper version at moderately rich colors.**
Let \(D_p(b)=\sum_{d,e}(R_{d,e}(b))_2\).
Any genuine witness which belongs to some candidate factor
pair used also by another witness of that color can be
assigned one such ordered collision. Distinct first
witnesses give distinct ordered collisions, even when
the factor assignments are chosen adaptively. Thus the
number of such possibly colliding witnesses is at most
\(D_p(b)\). On the box \(r_0(b)\le T^\lambda\), remove
the \(b\)'s with \(D_p(b)\ge T^{-\eta}r_0(b)\).
The same original-word Cauchy pays this discard if
\[
        \lambda+\eta<
              p(\beta-1/3)/2+\beta v/2-2t ,
\]
since \(r_0(b)^2\le T^{\lambda+\eta}D_p(b)\) there.
For \(p=24/25\) the limiting worst right side is
\(61/480>1/8\). Thus in the moderately rich region
\(K\le r_0(b)\le T^{1/8}\) almost all true witnesses
survive with **no collision under any permitted factor
assignment** in that scale. Very rich colors need not
obey this last conclusion. The estimate illustrates why
an average based solely on repeated occurrence of the
same factor group cannot account for all the witnesses.

**Weighted joint relations on the moderate factor menus.**
One can first discard the colors with
\(D_p(b)>T^{-\gamma}r_0(b)^2\) for any fixed \(\gamma\)
strictly below the right side of (2); this uses the same
Cauchy proof with \(\gamma\) in place of \(\mu+2\eta\).
On each remaining rich color use any actual assignment
of one genuine pair at this scale to each true witness.
Its pushforward probability \(P_b(d,e)\) then satisfies
\[
               \sum_{d,e}P_b(d,e)^2
                  \le r_0(b)^{-1}+T^{-\gamma}.
\]
The linear term is the actual same-witness debit;
all off-diagonal coincidences are bounded by \(D_p(b)\).
This holds uniformly even if the assignment rule is
picked separately for every fixed true path.
For two colors on such a path take independent actual
background witnesses and actual assignment rules fixed for
this path. If an allowable relation of their two factor pairs
has maximum left and right degrees \(D_1,D_2\), the Schur
bound on this relation gives its conditional weight at most
\[
                T^{-b_*+\varepsilon+o(1)}\sqrt{D_1D_2},
                         \qquad \gamma>b_* .
\]
For example the same moderate pair on both edges is a
matching, and any bounded-degree family of true coupled
factor tests is power-small in the actual true witness
measure. A previously specified fixed pool may enter
these assignment rules; if the second assignment depends
on the *sampled first witness*, use the weaker
\(\sqrt{D_1}\,T^{-b_*/2+\varepsilon+o(1)}\) by applying
the uniform second \(\ell^2\) estimate within that
conditional choice, not independence. Assignments
restricted to a retained fraction of the witness row
can alternatively be charged by the square of the
reciprocal fraction. An unrestricted relation on two
whole factor menus has no such degree bound.

For a concrete instance, set \(Q_i=d_i e_i\) on the two
moderate labels and specify, independently of the witness
choice for this true path,
\[
                  |Q_1-\Lambda Q_2-\Delta|\le T^\sigma,
                  \qquad |\Lambda|\asymp1 .
\]
In either direction the other \(Q_i\) is a **genuine
smooth integer** in a specified interval of width
\(O(T^\sigma)\), with divisor-many recoveries of its
factor pair. Hence both degrees are at most
\(T^{\sigma/3+o(1)}\) by the actual short-interval
bound. This alignment has strictly power-small
weighted contribution for \(\sigma<3b_*\) with fixed
slack (limit \(1/4\)), even though neither factor menu
has been made sparse. A compatible fixed progression
of step \(m\) on either side changes the relevant
interval capacity to \(T^{o(1)}(1+T^\sigma/m)^{1/3}\).
The centers of these tests can use the already fixed
path but not the later witness label being searched.

## 2. Shifted two-edge summation, including the genuine native residue

Fix the actual \(h\), a potential first-shore interior vertex
\(x\), and two prescribed, *different* neighboring vertices
\(z_1,z_2\) on the second shore. Their literal colors are
\(b_1=Cx-Dz_1,\ b_2=Cx-Dz_2\). As \(x\) varies, the
difference \(b_2-b_1=k\ne0\) and the residue \(b_1\bmod C\)
are both fixed. The same argument holds with shores
exchanged. Let the two background witnesses be
\((w_i,v_i)\) with \(w_i-v_i=b_i\), for \(i=1,2\).

There are two true sharing tests:
* parallel factors \(d\mid(w_1,w_2)\), \(e\mid(v_1,v_2)\);
* crossed factors \(d\mid(w_1,v_2)\), \(e\mid(v_1,w_2)\).
Here parentheses denote gcd. The factors are actual
\(CD\)-units because the background roots are.
In the parallel case exclude the shared-anchor terms
\(w_1=w_2\) or \(v_1=v_2\) for this first estimate.
The crossed case does not require a diagonal deletion.

Write \(M=C\), and \(b_1\equiv r\bmod M\).
In the parallel case put \(s=w_1-w_2\),
so \(v_1-v_2=s+k\). In the crossed case put
\(s=w_1+v_2\), so \(v_1+w_2=s+k\).
These last two values are positive; in the parallel
case they are nonzero by the stated deletion.
Keep the genuine first-root residue
\(\xi=w_1\bmod M\); the first root on the other side
is \(v_1\equiv\xi-r\bmod M\).
If \(L_{d}(s,\xi)\) is the full smooth row of the
appropriate sign at height \(T/d\), rescaled by the
true \(d\) and with this first-root residue, the
actual paired-witness count above is bounded by the
positive sum
\[
 \sum_{\substack{d,e,s\ :\ s,s+k\ne0\\ d\mid s,\ e\mid s+k}}
                     \sum_\xi L_d(s,\xi)L_e(s+k,\xi-r).       \tag{3}
\]
No background anchor or residue was substituted in
constructing (3). At fixed neighbors \(x\mapsto b_1\)
is injective; the augmented count of actual interior
roots and their witnesses is at most (3) too, dropping
only the requirement that the determined center and
its translate lie in their true stock for this upper.

Cauchy now pays the two factor menus by divisor-many
choices of the **other** factor at the true nonzero
difference or sum. The remaining full square at \(H=T/d\)
satisfies the exact second transposition
\[
       \sum_{s,\xi}L_d(s,\xi)^2
          =\sum_{M\mid \ell}r_{S(H)}(\ell)^2
          \ll T^{o(1)} H^{2/3}(1+H/M)^{1/3}.               \tag{4}
\]
For the equality for either sign, the two first points
are in the same genuine residue, and their difference
equals (up to sign) the other difference. Since \(d\)
is a unit at \(M\), \(M\) divides the actual difference
after division by \(d\). The last inequality uses the
actual first-pair AP budget times the stock bound on a
fixed row; it includes the \(\ell=0\) diagonal and remains
valid when \(M>H\).

Summing the real dyadic menus in (4), then taking the
square roots from Cauchy, gives for \(d\asymp T^a,e\asymp T^c\)
the upper
\[
 T^{[4-p+(1-a-v_C)_++(1-c-v_C)_+]/6+o(1)},
                         \qquad p=a+c .                    \tag{5}
\]
This includes every actual label pair in those menus;
there was no frozen factor type. For \(p\ge1\) the
bracket is at most \(4-p+(2-p-v_C)_+\), by convexity
over \(a,c\in[0,1]\), \(a+c=p\). If every counted
center has at least \(T^{2b_*-\epsilon}\) actual
witness pairs of this overlap kind (factor size
\(de\ge T^p\)), divide the *augmented* count by
that number. At \(p>25/16\) with fixed slack the
result is a power below the ordinary true center
cap \(T^{(1-v_C)/3+o(1)}\), uniformly in the near-critical
bins. For the comparison below \(p=2-v_C\) subtract
\(2b_*+(1-v_C)/3\) from (5); the worst limiting
difference is \(1/2+1/48-p/3\).
Beyond that break the bound only decreases.
This is a local all-menu power saving, not a statement
that the remaining graph's minimum degree is contradicted.

The parallel shared-anchor terms can be kept at a
slightly larger threshold. For example \(w_1=w_2\)
makes \(v_1-v_2=k\); the corresponding factor \(e\)
is divisor-many from that exact nonzero value and,
if \(de\ge T^p\), it is at least \(T^{p-1}\).
The shared anchor itself has at most \(T^{1/3+o(1)}\)
true choices, and the other pair after division by \(e\)
has at most \(T^{(2-p)/3+o(1)}\) choices.
Do not charge a menu for \(d\), since for the witness
upper it suffices that some such \(d\) existed.
The opposite equality is the same. This costs at most
\(T^{1-p/3+o(1)}\) before the witness multiplicity
division, and the analogous strict local threshold is
\(p>13/8\). It is important not to apply a divisor bound
to a zero \(s\) in (3).

## 3. True weighted exposure and the remaining gap

In a fixed actual path, sample each selected rich
background pair with its *uniform true row weight*,
rather than unweighting through the total number of
global factor menus. After exposing a previous pair
and the actual path roots, take witnessed factors
\(d\mid w,e\mid w-b\) supported on any fixed finite
union of these exposed prime supports. This menu
has subpower size **after actual exposure**. The
event \([d,e]\ge T^{1-3b_*+\epsilon}\) has conditional
weight \(\ll T^{-\epsilon/3+o(1)}\) up to the small
richness slack, by one genuine compatible AP
of modulus \([d,e]\) and the denominator \(K\).
Iterating over a fixed number of already exposed
root pairs leaves the same union-bound saving.
This removes large genuine overlap obstructions
in the **weighted witness** measure, not a statement
about the count of unordered private factor types.

One can also guarantee a fixed number of genuinely
private light primes on each auxiliary endpoint
for an entire fixed path. For its finitely many rich
rows, call a prime heavy if it divides a proportion
\(\ge(\log T)^{-\delta}\) of either endpoint
population of any row. The true prime-factor bounds
on each integer show that the union of these heavy
primes has \(O((\log T)^{1+\delta}/\log\log T)\)
elements. Add the fixed path support and previous
genuine witness supports. Rankin at any fixed
\(z>\delta/(1+\delta)\) makes this small-prime
pool have count exponent \(z\) (replace its primes
by the same number of smallest primes for an upper).
If a sampled endpoint's outside part is at most
\(T^\gamma\), its actual probability is thus at most
\(T^{\gamma/3+(1-\gamma)z-b_*+\varepsilon+o(1)}\).
For example \(\delta=.02,\ z=.020,\ \gamma=.18\)
leave a strict margin near the limiting bin.
Include the actual \(b\)'s prime support so the two
ends' fresh factors are coprime. One may select a
fixed number of fresh light primes from each chosen
endpoint and forbid them in subsequent pairs:
each such prohibition has probability at most
\((\log T)^{-\delta}\) per later row by its true
definition. This final exclusion costs only a
logarithmic error, not a power, and does not give
polynomially many globally private pivot choices.

The preceding fixed-factor CRT bound would turn into
a power saving for the full local interior stock if
a sufficiently small **joint** cover of factor types
were known. For example, at the symmetric limit
\(\Gamma=5/4,u=7/8\), if every counted center has
\(T^{1/6-o(1)}\) legitimate ordered witness pairs,
and a joint four-factor cover of size \(T^m\)
covers all those pairs, the fixed-factor box gives
\(T^{m+1/4-1/6+o(1)}\) centers. This beats \(T^{7/24}\)
if \(m<5/24\) with slack. But the separate smooth
menus give exponent \(2\Gamma/3=5/6\); the exact
average (1) can even force single-edge menu spreading.
Averaging over the divisor flags **of a fixed actual
witness** has only subpower multiplicity, and cannot
bridge a fixed-power gap by itself.

Thus the all-menu estimates here control exact
collision/concentration and actual shared-factor
sectors, not generic **low-overlap** independent
choices. The missing upper is a joint boundary or
shifted-witness estimate that applies without those
collision hypotheses. The [finite replay](../experiments/polylog_friable_witness_averages.mjs)
checks the proper zero debit, the two shifted
transpositions with actual residues, and the exponent
comparisons; it is not a proof of any asymptotic bound.
