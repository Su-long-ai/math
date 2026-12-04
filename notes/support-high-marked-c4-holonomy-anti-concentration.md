# High marked short C4: two nonprincipal values and per-origin holonomy anti-concentration

**Proved high-band positive statement.** On a bank-first marked exact dyad at
\(U\ge n^{9/5+\eta}\), \(\eta>0\) fixed, after an \(o(1)\) loss of the marked
square lower there are \(\gg M^{-o(1)}(U/n)^4\) actual ordered full-support
hollow, twelve-root C4s at each remaining \((p,t)\). On all but \(o(1)\)
of those same C4s both of their literal B09 holonomies are defined and
different from 1. More generally one may avoid two arbitrary origin-wise
lists of at most \(K\) nonzero field values, one for each opposite pairing,
at relative cost
\[
 M^{o(1)}\left(K\,\frac{n^{9/2}}{U^{5/2}}+\frac{n^5}{U^3}\right).
\]
In particular \(K\le n^{2\eta}\) is admissible, and \(K\le
n^{1/2-\varepsilon}\) at \(U\asymp n^2\), for fixed \(\varepsilon>0\).
For either pairing, conditioning on its **first complete true transition**
under the uniform law on the selected actual C4 family, the average largest
atom of its holonomy has the \(K=1\) bound. This is not a lower on a coherent
nonprincipal character, nor an assertion that an excess must occur in this
high band. For the two fixed principal values (H_1=H_2=1), the newer constant-value three-reference bound and the sharpened privacy ledger below give double nonprincipal extraction already for (Uge n^{12/7+eta}). The unrestricted eighth moment remains OPEN.

### 1. Input and a global live-chart deletion

Use the raw positive marked source in §§2–5 of
[bank-first root-injective hard dyads](https://github.com/Su-long-ai/math/blob/14f1d546c79d1c21c80aeb3ba5c9a85f70bff114/notes/integrator-bank-first-root-injective-hard-dyad.md),
not its downstream long-branch assumption. Thus \(p\asymp n\), \(p\mid
t\ne0\), \(M\le n^{O(1)}\), the whole actual root/score dictionary \(A_p\)
is injective, and on a marked dyad \(\mathcal B\) the actual record counts
\(R_{p,t}\asymp U\) obey \(\sum_{\mathcal B}R_{p,t}^2\ge n^{5+\delta}\).
Split off the finitely many coefficient-bad primes; for the good ones use the
fixed invertible depression of the cubic in the literal formulas. Enlarge
\(L=M^{o(1)}\) when needed. A fixed nonzero binary difference has \(L\)
ordered true lifts by its linear factor and a quadratic equation; the same
is true of a fixed binary sum except at the unique reflection level
\(\Lambda\), by the linear sum factor after depression. Fixed-score root
multiplicity is \(O(1)\); use the existing fixed-role distinct-score bank.
Each graph anchor pair has at most \(L\) true complementary witnesses, so
\(U\le L n^2\).

Write \(f(z)=z^3+\kappa z,\ Q(z,w)=z^2+zw+w^2+\kappa,\ d(z,w)=
f(z)-f(w)\) in the field, and let \(\phi\) be the literal phase in
[the all-prime proof](https://github.com/Su-long-ai/math/blob/4b2d4a7b012c1b126b2217c822dd206d030f794a/notes/b09-all-prime-irreducible-residue-curve.md).
For fixed true source chord \(c=(x,y)\) at a bank prime, its target
\(e=(z,w)\) in any marked transition satisfies \(d(e)=d(c)=G\ne0\bmod p\).
The level curve is geometrically irreducible: in \(r=z-w,\ s=z+w\),
\[
 3s^2=4G/r-r^2-4\kappa
\]
is irreducible over \(\overline{\mathbf F}_p(r)\) by the simple pole at
\(r=0\); the cleared equation has no vertical component. The three
literal factors to keep nonzero are
\[
 (x-y)Q(z,w)-(z-w)Q(x,y),\quad f(z)-f(x),\quad
 (z-x)Q(w,y)-(w-y)Q(z,x).
\]
The first is a nonzero quadratic, the second is a vertical polynomial,
and the last has cubic leading form \(zw(w-z)\), not proportional to
\(z^3-w^3\). Hence at most \(6+9+9=24\) candidate residue pairs lie in
their union by Bézout. The raw dictionary gives the same bound for actual
targets, even summing over all \(t\) marked by that \(p\). Every such
\((c,e)\) has a unique exact increment. There are \(O(n^2)\) source chords
and \(O(n)\) prime marks, so the aggregate vertical deletion costs
\(O(n^3)\) records (fixed role multiplicity is harmless).
But \(\sum_{\mathcal B}R_{p,t}\gg n^{5+\delta}/U\ge n^{3+\delta}/L\).
Discard the indices losing a fixed fraction of \(U\), rather than replacing
their exact \(t\) or choosing a new prime: the lost square mass relative to
the dyad lower is \(O(Un^3/n^{5+\delta})=o(1)\).
The usual zero source/target restrictions are automatic for genuinely
distinct score endpoints; dropping equal-anchor pairs costs \(O(Ln)\) at
one index, as does the target zero line \(Y=X-t\) even if present in its
full support. None of these counts uses a prime assigned after C4 extraction.

### 2. Count actual clean C4s without weakening full-support holes

At one retained \((p,t)\), keep a single surviving true witness at each
score edge \(X,Y\in S_p=P(A_p)\), and let its mark be \(t-X+Y\).
The working simple graph has at least \(U/L\) edges. Put
\(S=P(A)\), \(V=(S-S)\setminus\{0\}\); let \(W(d)\) contain **all** original
endpoint scores of all actual representations of the nonzero \(d\), in
either endpoint position. Its size is \(O(L)\). In particular it includes
possible witnesses removed by the prime mask, the chart cut, or the witness
choice. Delete whole left rows \(X-t\in S\) or \(\Lambda+t-X\in S\);
delete whole right columns \(Y+t\in S\) or \(\Lambda-t-Y\in S\).
Each condition cuts \(O(L)\) rows/columns by the nonzero exact \(t\):
the difference equations are nonzero and the two sum equations are not
at \(\Lambda\). With these cuts, for a graph vertex and a prescribed
possible witness score \(z\), only \(O(L)\) incident edges have \(z\) in
their full \(W\): putting \(z\) in either position leaves a binary
sum/difference of the remaining graph anchor and other witness score,
and each omitted line is exactly a possible zero/exceptional value.
This gives a local \(O(L^2)\) conflict bound for intersecting full pools.

Drop edges with \(W(t-X+Y)\) touching either incident anchor. In the
ordered score representation \(w-z=t-X+Y\), the cases \(z=X,w=Y\)
are already cut by the difference shadow lines. For \(w=X\) obtain
\(z+Y=2X-t\); for \(z=Y\) obtain \(w+X=2Y+t\).
Fix \(X\) in the first, \(Y\) in the second. Each costs \(O(L)\) per
fixed vertex except one exceptional vertex, where the trivial cost \(n\)
suffices. Combined with the preceding trims these are \(O(Ln)\) edges
at one index. We still have \(m\gg U/L\) selected true edges.

The ordered bipartite C4 homomorphism count is at least \((m/n)^4\):
the top singular value of the adjacency matrix is at least \(m/n\).
Repeated same-shore anchors cost \(O(nm)\); cross-shore equal anchor
scores cannot occur, because all four cross edges are present and every
\(X=Y\) edge was deleted. If a bounded-degree raw/signed-score conflict
relation is required as well as ordinary equality, delete the \(O(n)\)
conflicting cross edges before extraction. For opposite anchors \(X,X'\)
in such a relation the number of rectangles is bounded by
\(\sum_{X\sim X'}\operatorname{codeg}(X,X')^2
 \le n\sum_{X\sim X'}\min(\deg X,\deg X')=O(nm)\), and similarly on
the other shore. These are working-edge/rectangle deletions only.
Two edges with intersecting full \(W\)'s
cost \(O(L^2 n m)\): fix the first edge, choose the endpoint at the other
edge's specified opposite row if needed (at most \(n\) choices), use the
incident conflict bound, and for adjacent edges instead use this last
\(n\) for the unexposed cycle vertex. A pool touching a nonincident anchor
costs \(O(Lnm)\) by first choosing its edge, then the possible offending
anchor, then the last vertex. The loss relative to the lower is
\(M^{o(1)}n^5/U^3=o(1)\) already for \(U\ge n^{5/3+\eta}\). Every remaining ordered rectangle
has four distinct matching roots and eight private witness roots, all in
the old \(A_p\); witness pools and anchor privacy are checked in \(S\)
before masking.

For the positions take
\[
 (v_0,v_1,v_2,v_3)=(0,\ X'-X,\ t-X+Y,\ t-X+Y')
\]
and the old matching offsets: the four original anchor scores are
\(X,X',Y,Y'\). Both matching marks are present through these anchors.
Every triple of positions contains two adjacent cross edges. If a
translate of \(+S\) **or** \(-S\) covered these three positions, the shared
translated endpoint score would belong to both of the corresponding
full cross-edge pools \(W\), impossible. Thus no artificial holes have
been created by thinning an edge set. This proves the asserted C4 lower
with genuine full-support holes, without a high-degree theorem for
adversarially coloured cycles.

### 3. A per-origin list bound on the very same true C4s

Every raw edge transition \(E=(c_E,e_E)\) keeps its two original physical
chords; the available vertex set \(\mathcal E\) has \(N\le LU\).
For each opposite pairing, its first and second true transitions \(E,F\)
are two of these vertices. With \(\phi\) ordered as above,
\[
 H(E,F)=\phi(c_E,e_E)\phi(c_F,e_F)/
                [\phi(c_E,c_F)\phi(e_E,e_F)].
\]
These are exactly the \(02|13\) and \(03|12\) literal holonomies of
[the old true transition construction](https://github.com/Su-long-ai/math/blob/14f1d546c79d1c21c80aeb3ba5c9a85f70bff114/notes/c4-l2-parallel-b09-transitions-at-original-switch.md).
The short carrier uses \(P(y)-P(x)\) rather than \(P(x)-P(y)\); pass the
negative of the increment to the all-prime field equations, without
reversing either individual raw chord. For fixed \(E\) the three bad
horizontal factors for each of the source and target projections are
bounded-degree proper plane curves (same polynomials from §1).
Any such curve contains \(O(n)\) allowed raw pairs by slicing, including
its boundedly many exceptional vertical lines. The complementary true
chord score is then fixed by the original exact \(t\), leaving \(L\)
lifts. Thus each pairing has at most \(O(LnN)\) raw ordered partner pairs
with undefined horizontal factors or zero numerator. One opposite pair
already determines its complete C4 up to \(L^{O(1)}\) completions at
exact \(t\), by the
[opposite-pair variable-order correction](https://github.com/Su-long-ai/math/blob/14f1d546c79d1c21c80aeb3ba5c9a85f70bff114/notes/integrator-c4-opposite-pair-enumeration-correction.md).
The resulting deletion is \(M^{o(1)}nU\), relative cost
\(M^{o(1)}n^5/U^3\). No score-pair or field-pair count substitutes for the
remaining actual C4s.

Let \(\mathcal L(E)\subset \mathbf F_p^\times\) be any list assigned to
each first complete transition, before a partner is read. The lists may
be chosen from the entire known actual data, and differ by row. For
fixed clean references \(E_1,E_2\), the conditions \(H(E_i,F)=h_i\)
for any prescribed nonzero \(h_i\in\mathcal L(E_i)\) are exactly (1)
of the all-prime proof, with the nonzero reference scalar
\(w_i=\phi(c_{E_i},e_{E_i})\) replaced by \(w_i/h_i\).
That proof uses arbitrary nonzero units in these locations: the
specialization only sees the ratio as a nonzero unit, and the concluding
branch tests a pole against a nonzero finite scalar multiple of the same
coordinate ratio. No condition \(h_1=h_2\), and no inertness hypothesis,
are used. The resulting projected curve bound is uniform in the chosen
units; slicing the original injective dictionary and lifting the second
chord via exact \(t\) gives \(O(Ln)\) true common partners per unit pair.

For clarity on exceptions, individual derivative-critical references
are \(O(Ln)\): one specified raw slot belongs to a bounded residue set,
then choose the other root of its chord and lift the complementary exact
score. Pay all their edges by \(O(LnN)\). Conflict between two remaining
reference rows is a relation of maximum degree \(O(Ln)\): any forbidden
coincidence of a fixed head, slot, score or native ordinary gap fixes a
specified raw root residue (respectively fixes the mate given the first
root), and the complementary chord has a fixed exact score. All flags
used in the all-prime proof are included in this budget. At a particular
candidate neighbour \(F\), the number of ordered conflicting reference
pairs is therefore at most \(O(Ln)\deg F\), not \(O(LnN)\) for each \(F\).
Writing \(e\) for the retained list-hit edge count and \(N_R\le N\)
for the right shore size, directed bipartite Cauchy gives
\[
 \frac{e^2}{N_R}\le\sum_F(\deg F)^2
 \ll Ln\left(\left(\sum_E|\mathcal L(E)|\right)^2+e\right).
\]
The diagonal is included in the \(e\) term. Reinsert the critical
references to obtain \(e\ll M^{o(1)}(nN+\sqrt{nN_R}\sum_E|\mathcal
L(E)|)\). In particular \(K=\max_E|\mathcal L(E)|\) gives
\(M^{o(1)}(K N^{3/2}\sqrt n+nN)\).

Apply this separately to the two genuine opposite pairs, lift each
bad ordered pair only by its own \(L^{O(1)}\) C4 completion cost, and
divide by the lower in §2. The union bound is in a common set of actual
C4s. It does not fix \(02|13\) and then pretend to see a new free
book for \(03|12\). Take both lists to be \(\{1\}\) to get a genuine
double-nonprincipal **field-value** conclusion. Taking each list to be the
most frequent value among completions at that origin proves the stated
average maximum-atom bound; conditional collision probability is smaller.

There are at most \(L^{O(1)}\) actual C4s per normalized six-mark code
and exact \(t\): the two matching secants are nonzero and have \(L\)
lifts each, and the four remaining cross marks do likewise. The native
prime multiplicity per exact \(t\) is also subpower. Thus at this scale one
may also count distinct normalized codes at subpower cost. This is a
positive selection from the raw original marked bank, **not** a derivation
of the old centered weighted operator's lower. Even the uniform law on
\(\mathbf F_p^\times\setminus\{1\}\) has nonprincipal character averages
of absolute value \(1/(p-2)\), while it avoids the principal field value
completely. No independent \(H_1,H_2\) mixing, common character, or
positive-to-signed transfer is asserted.

[Exact integer/field regression](https://github.com/Su-long-ai/math/blob/ef6bd2c9376542bf1d3609a20335480607658660/experiments/check_support_high_marked_c4_holonomy_lists.js):
two true twelve-root pure-cube hollow C4s at \((p,t)=(113,15255),
(1553,-293517)\) give \((H_1,H_2)=(53,7),(1094,1004)\). The script checks
all genuine witness pools and the full \(\pm S\) holes, the prescribed
unit rescaling for every nonzero value in both fields, and 302688
same-level field chord pairs; the largest observed vertical bad fibre
is 14. These finite checks are not used as proof of the uniform bounds.

### Fixed-value improvement after the all-prime three-reference theorem

The separate [constant-holonomy incidence theorem](https://github.com/Su-long-ai/math/blob/94e65813c01f82fd5e746d200e0a98e657f23737/notes/b09-three-reference-principal-incidence.md)
gives \(M^{o(1)}(N^{5/3}+nN)\) actual ordered pairs at **each separately
fixed** value, instead of the general per-row-list bound. In the same
unmodified extraction the relative loss for such a value is now
\(M^{o(1)}(n^4/U^{7/3}+n^5/U^3)\). Using it separately in each
opposite pairing, both fixed principal values can therefore be excluded
at \(U\ge n^{12/7+\eta}\). This makes no claim about origin-dependent
lists at that stronger exponent. Changing a fixed value in either
pairing costs only the same one application; selecting \(K\) globally
fixed values costs at most \(K\) such applications.
