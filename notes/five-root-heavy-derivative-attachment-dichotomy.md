# Heavy-derivative carrier attachment dichotomy: five-root payment or a clean two-port center book

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proved deterministic routing of the only remaining copy issue in the heavy-derivative q-side supplier.  Low auxiliary-center load is paid by the five-root terminal; high load is exactly a fixed-outer-pair multi-center two-port book, hence routes to the existing clean common-boundary theta machinery.  Scalar eighth remains OPEN on the high-load spectral branch.

The local supplier
\`five-root-heavy-derivative-q-supplier.md\` proves:

> for one fixed heavy-derivative carrier
> \[
> (q,e,d_*,b,\text{port}),
> \]
> one source outer record \(R\), and one target upper anchor \(a\),
> there are only \(M^{o(1)}\) translated target records \(R+d_*\).

The only unresolved issue was that the same underlying outer pair
\[
                         (R,S),\qquad S=R+d_*              \tag{1}
\]
might admit many auxiliary physical centers \(e\), hence many derivative
carrier witnesses.

This note shows that there is no diffuse third possibility.

## 1. Attachment load

Work inside one root-private synchronized strip/book
\[
                         \mathcal B
\]
of size \(K\), at one fixed genuine \((p,q,h)\) label and one fixed finite
port convention.

For an ordered pair of distinct outer records
\[
                         (R,S)\in\mathcal B^2,
\]
define its heavy-derivative center set
\[
 \mathcal C(R,S)
 =
 \{\,e\in\mathcal B\setminus\{R,S\}:
       (e;R,S)\text{ realizes a live one-port heavy-derivative transition}
   \,\}.                                                     \tag{2}
\]

All actual denominator/unit/endpoint-disjoint restrictions are included in
the definition.

Put
\[
                         L(R,S)=|\mathcal C(R,S)|.           \tag{3}
\]

The derivative value
\[
                         b_e(R,S)
   =F_e(S)F_e(R)^{-1}
\]
is determined by the physical triple \((e;R,S)\); no additional multiplicity
is hidden in \(b\).

Finite port roles cost only an absolute factor.

## 2. Low-load branch: projection to underlying E8 pairs is subpower

Fix any subpower threshold
\[
                         \Lambda=M^{o(1)}.                  \tag{4}
\]

Suppose
\[
                         L(R,S)\le\Lambda                  \tag{5}
\]
for every outer pair in a selected heavy-derivative family.

Then forgetting the center witness maps the decorated derivative atoms to
underlying same-level outer pairs with multiplicity at most
\[
                         O(\Lambda).                        \tag{6}
\]

For every fixed center/derivative witness, the q-side five-root theorem
gives
\[
 \#\{S:
  R,\text{ one upper root of }S,\text{ carrier fixed}\}
 \le M^{o(1)}.
\]

Summing the finite role choices and the subpower center multiplicity, the
same literal five-root prefix has only
\[
                         M^{o(1)}                          \tag{7}
\]
underlying target completions in the low-load branch.

Thus the low-load derivative carrier is a genuine fifth-scale supplier:
the auxiliary-center projection costs only a subpower factor.

## 3. High-load branch is a fixed-outer-pair center book

Now suppose one pair has
\[
                         L(R,S)>\Lambda.                    \tag{8}
\]

The outer records \(R,S\) are fixed and the physical center \(e\) varies
through more than \(\Lambda\) root-private book leaves.

Apply the same two-port construction used in
\`notes/integrator-crt-strip-to-clean-two-port-theta.md\`.

For every eligible center \(e\), the fixed finite port convention gives a
two-edge walk
\[
                         W_e(R,S)
\]
whose two graph boundary roots are chosen from the physical roots of the
fixed outer records \(R,S\).

Because each outer record has only four physical roots, the ordered
boundary pair
\[
                         \beta_e(R,S)
\]
takes at most
\[
                         4\cdot4=16                         \tag{9}
\]
values as \(e\) varies.

Hence one boundary value is used by at least
\[
                         L(R,S)/16                         \tag{10}
\]
centers.

Any two distinct centers \(e,e'\) with the same boundary produce a genuine
common-boundary four-edge word
\[
                         W_e(R,S)\cup W_{e'}(R,S).
\]

Since the synchronized book is root-private, all four underlying records
\[
                         R,S,e,e'
\]
are physically disjoint in the required places.  Thus these are clean
two-port theta words of exactly the type already used by the C01/C02/B04/B09
common-boundary machinery.

The number of ordered center pairs in this one boundary class is
\[
 \boxed{
 \gg L(R,S)^2.
 }                                                           \tag{11}
\]

So a polynomial failure of the auxiliary-center attachment bound produces
a polynomial fixed-outer-pair theta book automatically.

## 4. Weighted version

Let one decorated derivative witness \((e;R,S)\) carry its original
nonnegative physical weight
\[
                         \omega(e;R,S).                     \tag{12}
\]

For the fixed outer pair define the total center load
\[
                         A(R,S)
   =\sum_{e\in\mathcal C(R,S)}\omega(e;R,S).                \tag{13}
\]

Partition the centers into the at most 16 boundary classes.  If
\[
                         A_\beta
\]
is the mass of one class, then
\[
                         \sum_\beta A_\beta=A(R,S).
\]

Therefore
\[
 \boxed{
 \sum_\beta A_\beta^2
 \ge
 {A(R,S)^2\over16}.
 }                                                           \tag{14}
\]

After removing the center diagonal,
the weighted common-boundary pair mass is at least
\[
 {A(R,S)^2\over16}
 -
 \sum_e\omega(e;R,S)^2.                                    \tag{15}
\]

Thus any fixed outer pair whose center load is large compared with its
single-center atom cap gives a genuine positive common-boundary theta
reservoir with the original weights.

No uniformity of the center weights is assumed.

## 5. Relation to the existing prefix-load dichotomy

The older C01 prefix-load theorem starts from a family of common-boundary
words and says:

* either a fixed crossed edge has high return-prefix load;
* or a large crossed-edge-disjoint packing exists.

The present theorem acts one step earlier:

\[
\boxed{
\text{heavy derivative center replication on one outer pair}
\Longrightarrow
\text{positive common-boundary word mass}.
}
\tag{16}
\]

Therefore the complete routing is

\[
\boxed{
\begin{array}{c}
\text{heavy-derivative decorated atoms}\\
\Downarrow\\
\text{low center load}
\quad\text{or}\quad
\text{high center load}\\
\Downarrow\hspace{24mm}\Downarrow\\
\text{q-side five-root terminal}
\quad
\text{clean two-port theta carrier}.
\end{array}
}
\tag{17}
\]

Once on the theta carrier, all later prefix-replication issues are already
handled by the existing C01 dichotomy.

## 6. What the high-load branch still needs

Equation (11) / (15) is a **positive carrier** statement only.

It does not assert that the resulting theta words already satisfy

* zero total B04 voltage;
* the physical one-character B09 holonomy;
* or the final signed spectral selector.

Those remain the current two-port spectral/normalization frontier.

So the high-load branch is not declared paid by the present note.

What is proved is narrower and sufficient for the supplier program:

> auxiliary-center multiplicity is no longer a hidden failure mode of the
> heavy-derivative five-root decoder.  If it is not subpower, it leaves the
> five-root supplier route and becomes an already-identified clean two-port
> positive carrier.

## 7. Updated generic p-score-unit routing

On the synchronized heavy-derivative residual:

### Low auxiliary-center attachment
The independent q-side derivative measurement is a genuine five-root
supplier and gives \(M^{o(1)}\) target completions per literal five-root
prefix.

### High auxiliary-center attachment
A fixed outer pair supports a polynomial multi-center book and hence a
polynomial clean common-boundary theta reservoir.

Thus the generic p-score-unit branch has acquired an actual exit which was
absent from the p-active/raw-menu analysis:

\[
\boxed{
\text{generic p-score-unit heavy derivative}
\Longrightarrow
\text{five-root paid}
\ \text{or}\
\text{two-port theta structured}.
}
\tag{18}
\]

No single-native-prime short raw menu is used in either branch.
