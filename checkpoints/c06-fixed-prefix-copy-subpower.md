# C06 checkpoint — fixed physical prefix copy is subpower in the fixed-\(H\) high-load book

**Issue:** #27  
**Branch:** \`research/c06-counterexample-stress\`  
**Status:** PROVED elimination of one branch of the high-load book dichotomy. Scalar eighth remains open.

C06 previously proved the following weighted trichotomy for a high-load
fixed-\(H\) book around one fixed crossed edge \(e_*\).

After fixing the role/orientation of \(e_*\), aggregate every complementary
physical prefix \(P\) by its total word weight \(q(P)\). For every threshold
\(D\), either:

1. one fixed physical prefix has \(q(P)\ge D\);
2. one extra physical root has rooted prefix load at least \(D\);
3. there are at least \(\Lambda/(13D)\) pairwise extra-root-disjoint
   common-boundary prefixes.

C02's new fixed-crossed-edge provenance theorem now eliminates branch 1 at
every polynomial threshold.

The point is stronger than “one active edge has bounded provenance”:

> once the entire physical four-edge word is fixed, the number of original
> fixed-\(t_0\) two-port decorations realizing that word is still only
> \(M^{o(1)}\).

Therefore the aggregate weight of one fixed physical prefix is
\(M^{o(1)}\), since every original positive word weight is at most \(1\).

Hence a polynomial high-load book has only two genuine successors:

- a polynomial fixed-root concentration; or
- a polynomial root-private multi-level \(\theta_3\).

---

## 1. Fixed physical crossed edge has subpower provenance

C02 checkpoint
\[
\texttt{c02-fixed-crossed-edge-two-port-provenance.md}
\]
proves the following in one genuine fixed-\((p,t_0)\) cell.

For one fixed ordered physical crossed edge
\[
e=(D,C,A,B),
\]
the number of original triples
\[
(r,s,i)
\]
of center record, outer-neighbor record and port role mapping to \(e\) is
\[
\boxed{M^{o(1)}.}
\tag{1}
\]

The proof uses two independent nonzero binary cubic-difference fibres:

- one completes the missing roots of the center record;
- one completes the missing roots of the outer record.

All exact row/code/lift restrictions only decrease this fibre.

---

## 2. Fixing a full physical word has subpower decorated preimages

Fix an ordered physical common-boundary word
\[
\mathcal C=(e_1,e_2,e_3,e_4)
\]
of crossed B04 edges in the fixed-\(t_0\) two-port carrier.

Each edge \(e_j\) has at most \(M^{o(1)}\) possible original provenance
triples by (1).

A valid decorated word is a **consistent subset** of the Cartesian product
of those four provenance menus, because adjacent edges must share the
required original center/walk data.

Therefore
\[
\boxed{
\#\{\text{decorated two-port words above fixed }\mathcal C\}
\le
\prod_{j=1}^4 M^{o(1)}
=
M^{o(1)}.
}
\tag{2}
\]

No independence of the four provenance choices is assumed: consistency only
shrinks the product menu.

The same conclusion holds if one of the four edges is the already fixed
closing edge \(e_*\) and the other three are recorded as one ordered physical
prefix \(P\).

Thus:
\[
\boxed{
\#\{\text{decorated fixed-\(t_0\) words above }(e_*,P)\}
\le M^{o(1)}.
}
\tag{3}
\]

---

## 3. Aggregate prefix weight is subpower

The positive common-boundary amplification uses reciprocal-row word weights
of the form
\[
w(\mathcal C)
=
\prod_{\ell}
N_{g_\ell}^{-1}
\]
with a fixed bounded number of factors.

Since every nonempty row has
\[
N_g\ge1,
\]
\[
\boxed{
0<w(\mathcal C)\le1.
}
\tag{4}
\]

For one fixed physical prefix \(P\), C06 defined
\[
q(P)
=
\sum_{\mathcal C:\,\mathcal C\setminus e_*=P}
w(\mathcal C).
\]

Combining (3) and (4),
\[
\boxed{
q(P)\le M^{o(1)}
}
\tag{5}
\]
uniformly in \(P\).

A dyadic row-size decomposition can sharpen (5) by inserting the
corresponding reciprocal \(G,H,\ldots\) factors, but the subpower bound is
already enough for the structural dichotomy.

---

## 4. Polynomial fixed-prefix branch is impossible

Suppose the selected fixed-\(H\) high-load edge book has total load
\[
\Lambda\ge n^\rho
\]
for fixed \(\rho>0\).

Take the C06 square-root threshold
\[
D=\sqrt{\Lambda}\ge n^{\rho/2}.
\]

Because
\[
M^{o(1)}=n^{o(1)}
\]
at the critical height, equation (5) gives, for large \(n\),
\[
q(P)<D
\]
for every fixed physical prefix.

Therefore the fixed-prefix copy branch of the C06 trichotomy is empty.

The high-load book must satisfy one of:

### rooted concentration
there exists a physical root \(x_*\) outside the two required graph
boundaries with
\[
\boxed{
R(x_*)\ge n^{\rho/2-o(1)};
}
\tag{6}
\]

### root-private common-boundary family
there are at least
\[
\boxed{
L\ge n^{\rho/2-o(1)}
}
\tag{7}
\]
distinct complementary prefixes which are pairwise root-disjoint outside
the fixed boundary and have one common true multi-level voltage.

No hidden original-record provenance can create a third polynomial branch.

---

## 5. One fixed original provenance may also be retained

C02's theorem gives at most \(M^{o(1)}\) provenance triples for the fixed
edge \(e_*\).

Hence a further positive pigeonhole retains one exact
\[
(r_*,s_*,i_*)
\]
with only subpower loss in the fixed-edge book mass.

In particular:

- the original center record \(r_*\) is fixed;
- the original neighbor producing \(e_*\) is fixed;
- the port used by \(e_*\) is fixed;
- the opposite source port
  \[
  c_0=\pi_{\rm opp}(r_*)
  \]
  used by the sibling edge in the same length-two walk is fixed.

Thus all variation in the first walk of the book occurs through target
chords of one fixed physical source chord \(c_0\).

This is precisely the setup of C01's all-row fibre theorem
\[
\boxed{
(c_0,\zeta,\nu)\Longrightarrow\le32\text{ target chords}.
}
\tag{8}
\]

Equation (8) does not by itself supply a character after positive
majorization, but it gives the correct physical code for the next structural
split.

---

## 6. Consequence for future high-load arguments

Any polynomial high-load proof may now assume, after \(n^{o(1)}\) loss:

1. one fixed crossed edge \(e_*\);
2. one fixed original provenance \((r_*,s_*,i_*)\);
3. one fixed opposite source chord \(c_0\);
4. no large repeated copy of one complete physical prefix.

Hence a large book must come from **genuine extension diversity**, not from
role-switch multiplicity.

A useful next weighted split is:

- either one sibling target chord \(d\) from \(c_0\) supports a polynomial
  common-boundary partner bucket;
- or the book uses polynomially many sibling targets.

In the second case, (8) implies polynomial diversity of the joint physical
labels
\[
(\zeta(c_0,d),\nu(c_0,d)).
\]

In the first case, the entire first length-two walk is physically fixed and
the remaining mass is a common-boundary book of second walks.

Neither conclusion uses an auxiliary character/projector.

---

## 7. Scope

This checkpoint does **not** claim that the rooted-concentration branch (6)
is already paid by A05's original shared-root covariance theorem.

C03 has repeatedly warned that a root repeated after two-port role switching
is not automatically the same typed shared-root event as the original
same-level covariance sector.

That transfer must be proved role by role.

Likewise, polynomial diversity of \((\zeta,\nu)\) after positive
majorization is support information only; it does not recreate the discarded
multiplicative character.

---

## 8. Highest-value successor

The high-load book is now reduced to two typed problems.

### Rooted branch
Fix the role of the repeated physical root among the three complementary
crossed edges and determine whether it pulls back to:

- an original shared root already paid by A05;
- a fixed two-center/rooted neighbor load;
- or a genuinely new companion-root book.

### Private branch
With fixed \(c_0\), split by the sibling target edge.  If no sibling edge is
heavy, extract polynomially many distinct \((\zeta,\nu)\) states; if one is
heavy, fix the full first walk and analyze the remaining common-boundary
second-walk book.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
