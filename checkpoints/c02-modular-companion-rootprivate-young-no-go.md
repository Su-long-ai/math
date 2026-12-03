# C02 checkpoint — modular same-level companions still admit Young-critical relative-label energy

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED asymptotic finite-field no-go for any strictness theorem using only q-modular companion / root-private / distinct-column data. Scalar eighth remains OPEN.

The live word-level frontier asks whether the extra canonical-strip structure

\[
\text{same exact }h
+\text{ companion chords}
+\text{ root privacy}
+\text{ distinct q-columns}
\]

forces better-than-Cauchy synthesis inside one fixed native-shift matching.

C08 already proves that the **one-chord** all-boundary relative label can
have Young-critical energy.  This checkpoint shows that adding all of the
corresponding **mod-q** record structure still does not repair it.

For all sufficiently large good primes \(q\), with
\[
P(X)=X^3+X
\]
and the fixed source port chords
\[
c_1=(19,4),\qquad c_2=(5,8),
\]
there exist

- one quotient-phase value \(Q_0\in\mathbf F_q^\times\);
- \(K\ge c q\) target port chords \(d_1,\ldots,d_K\);
- companion chords \(e_1,\ldots,e_K\);

for one absolute \(c>0\), such that:

1. all \(2K\) chords assemble into \(K\) four-root records
   \[
   R_i=(d_i,e_i)
   \]
   on the same q-native level
   \[
   G(d_i)+G(e_i)=0\pmod q;
   \]
2. the \(4K\) record roots are pairwise disjoint, and may also be chosen
   disjoint from the fixed source roots;
3. the q-native pair-score columns of the \(R_i\) are pairwise distinct;
4. the relative phase is constant:
   \[
   Q(d_i)=Q_0;
   \]
5. the relative voltages
   \[
   H_i=H(d_i)
   \]
   are pairwise distinct;
6. their additive / group-relative energy satisfies
   \[
   \boxed{
   E^+(\{H_i\})
   \ge \frac{K^4}{q}
   \gg K^3.
   }
   \]

The two fixed source chords can themselves be completed to root-private
q-native level-zero records at constant cost, so the whole configuration can
be realized inside a modular synchronized record book.

Therefore:

\[
\boxed{
\text{q-modular same-level companion data}
+\text{ root privacy}
+\text{ distinct columns}
\not\Rightarrow
\text{better-than-Young relative energy}.
}
\]

This does **not** construct the canonical integer heavy strip.  In the real
problem the common level is one literal nonzero integer \(h\), the records
also occupy one fixed p-row pair, and all scores come from one physical
integer root set.  Those are exactly the pieces absent here.

Hence the remaining strictness must use at least one genuinely arithmetic
input:

- equality of the **exact integer** level, not only \(h\equiv0\pmod q\);
- the synchronized first-prime p-row provenance;
- the integer CRT carries;
- or an exact characteristic-zero carrier inverse.

No theorem depending only on the modular q-record geometry can close the
current matching-Cauchy loss.

---

## 1. Relative map

For a chord
\[
c=(x,y)
\]
put
\[
G(c)=P(x)-P(y).
\]

For source \(c\) and target \(d=(z,w)\), use the actual level-weighted
voltage
\[
\mathcal W(c,d)
=
\bigl(G(c)-G(d)\bigr)
\frac{z-w}{(x-y)-(z-w)}
\]
and the B09 quotient phase
\[
\theta(c,d)
\]
on the standard live chart.

For the two fixed sources define
\[
H(d)=\mathcal W(c_1,d)-\mathcal W(c_2,d),
\]
\[
Q(d)=\theta(c_2,d)\theta(c_1,d)^{-1}.
\]

C08 proves the uniform all-boundary fibre theorem
\[
\boxed{
(H,Q)\text{ fixed}
\Longrightarrow
O(1)\text{ live target chords}.
}
\tag{1}
\]

---

## 2. A dense phase slice exists

For the fixed rational source pair above, all denominator, zero-phase and
root-collision exclusions defining the live chart are bounded-degree proper
curves in the target plane.

Hence, for all but finitely many primes,
\[
\#\{d:d\text{ live}\}
=
q^2+O(q).
\tag{2}
\]

There are only \(q-1\) possible nonzero values of \(Q\).  Therefore some
phase \(Q_0\) has
\[
\boxed{
\#\{d:Q(d)=Q_0,\ d\text{ live}\}
\gg q.
}
\tag{3}
\]

To turn (3) into an endpoint-disjoint target matching, one must rule out a
phase fibre which is concentrated on finitely many vertical or horizontal
lines.  For the displayed source pair this can be checked exactly over
\(\mathbf Q\).

Write
\[
Q(z,w)=\frac{N(z,w)}{D(z,w)}
\]
in lowest rational form.

Treat \(N,D\) as polynomials in \(w\), with coefficients in
\(\mathbf Q[z]\).  The gcd of all nonzero projective coefficient minors
\[
N_i(z)D_j(z)-N_j(z)D_i(z)
\]
is
\[
\boxed{
11804
(z-19)(z-5)
(z^2+5z+26)
(z^2+19z+362).
}
\tag{4}
\]

Treating \(N,D\) as polynomials in \(z\), the corresponding gcd is simply
\[
\boxed{11804.}
\tag{5}
\]

Thus, outside the finite bad-prime set and at most six exceptional
\(z\)-values, \(Q(z,w)\) is a nonconstant bounded-degree function of \(w\);
there is no horizontal constant family at all.

Delete those \(O(q)\) exceptional-line targets **before** pigeonholing the
phase.  Equation (2) remains \(q^2+O(q)\), so a phase \(Q_0\) still satisfies
(3), and the bipartite graph of target endpoints in that slice has bounded
degree in both directions.

Therefore it contains a matching of size
\[
\boxed{\gg q.}
\tag{6}
\]

---

## 3. Distinct voltages cost only a constant factor

Apply the C08 fibre theorem (1) to the matching (6).

For fixed \(Q_0\), every prescribed voltage \(H\) occurs on only \(O(1)\)
target chords.  Keeping one target per voltage therefore leaves
\[
\boxed{
K_0\gg q
}
\tag{7}
\]
pairwise endpoint-disjoint target chords with pairwise distinct \(H\)-values.

All target scores \(G(d)\) are nonzero on the live chart.

---

## 4. Every target has linearly many companion chords

Fix one selected target
\[
d=(z,w)
\]
and write
\[
L=-G(d)\ne0.
\]

A companion chord
\[
e=(a,b)
\]
must satisfy
\[
\boxed{
P(a)-P(b)=L.
}
\tag{8}
\]

For \(P(X)=X^3+X\), the affine plane cubic (8) is absolutely irreducible
whenever \(L\ne0\).  This is the same nonzero cubic-difference lemma already
used in the C01/C02 path arguments.

Hence, outside a finite bad-prime set, Hasse--Weil gives
\[
\boxed{
\#\{(a,b)\in\mathbf F_q^2:P(a)-P(b)=L\}
=
q+O(\sqrt q).
}
\tag{9}
\]

No solution of (8) has \(a=b\).

So every selected target has \(\asymp q\) available companions.

---

## 5. Greedy root-private completion

Suppose \(m\) full records have already been selected.

They use at most
\[
4m+O(1)
\]
forbidden roots, including the fixed source roots if desired.

For one forbidden value of \(a\), equation (8) has at most three \(b\)'s;
the same holds after fixing \(b\).  Thus all used roots exclude only
\[
O(m)
\]
points of the companion curve.

Now define the q-native record column by orienting
\[
d=(z,w),\qquad e=(a,b)
\]
with positive roots \(z,a\) and negative roots \(w,b\):
\[
\boxed{
C=P(z)+P(a)=P(w)+P(b).
}
\tag{10}
\]
Equality follows from (8).

For a prescribed already-used column \(C_*\), equation
\[
P(a)=C_*-P(z)
\]
has at most three \(a\)'s, and then (8) leaves boundedly many \(b\)'s.
Therefore one used column excludes only \(O(1)\) companion points.

After \(m\) steps, root and column exclusions together remove only
\[
O(m)
\]
of the \(q+O(\sqrt q)\) candidates.

Choose a sufficiently small absolute \(c>0\).  Greedy selection can
therefore continue for
\[
m\le cq.
\]

Starting from the matching (7), this gives
\[
\boxed{
K\ge cq
}
\tag{11}
\]
full records satisfying simultaneously:

- four distinct roots per record;
- pairwise disjoint roots across records;
- pairwise distinct q-native columns;
- common modular exact level
  \[
  G(d_i)+G(e_i)=0;
  \]
- fixed relative phase \(Q_0\);
- pairwise distinct relative voltages \(H_i\).

The same argument first completes the two fixed source chords into disjoint
level-zero records if one wants the source pair itself embedded into the
same modular book.

---

## 6. Young-critical energy is automatic

Let
\[
\mathcal H=\{H_1,\ldots,H_K\}\subset\mathbf F_q.
\]

Because the \(H_i\) are distinct,
\[
|\mathcal H|=K\ge cq.
\]

Write
\[
r_{\mathcal H-\mathcal H}(t)
=
\#\{(a,b)\in\mathcal H^2:a-b=t\}.
\]

Cauchy over the \(q\) differences gives
\[
E^+(\mathcal H)
=
\sum_t r(t)^2
\ge
\frac{K^4}{q}.
\tag{12}
\]

Using \(K\ge cq\),
\[
\boxed{
E^+(\mathcal H)
\ge
c\,K^3.
}
\tag{13}
\]

All labels have the same multiplicative coordinate \(Q_0\), so this is
exactly the group-relative energy in
\[
\mathbf F_q\times\mathbf F_q^\times.
\]

Thus the one-port Young \(K^3\) scale is asymptotically sharp **even after
adding a full root-private, distinct-column, modular same-level record
completion**.

---

## 7. Finite regression

The accompanying experiment uses the same source chords and performs a
deterministic greedy companion completion.

Representative outputs are:

| \(q\) | chosen phase | full records \(K\) | relative energy |
|---:|---:|---:|---:|
| 23 | 14 | 3 | 19 |
| 29 | 12 | 4 | 28 |
| 41 | 24 | 6 | 86 |
| 59 | 12 | 11 | 407 |
| 71 | 3 | 13 | 661 |
| 83 | 32 | 16 | 1188 |
| 89 | 79 | 18 | 1790 |
| 101 | 92 | 22 | 2902 |

The deterministic greedy is not optimized; its role is only to exhibit the
scaling predicted by the proof.

---

## 8. Consequence for the live C02 frontier

This checkpoint rules out the following hoped-for shortcut:

> same-q-level companions + root privacy + distinct native columns make the
> one-port relative label relative-Sidon, hence improve Young.

False.

The current fixed-\(\tau\) matching theorem must use data not visible in the
mod-q record system.

The clean remaining candidates are now:

1. **literal exact level:** exploit that every leaf has one common nonzero
   integer \(h\), not merely \(h\equiv0\pmod q\);
2. **first-prime row coupling:** use that the same records lie on one fixed
   pair of p-score rows with \(p\nmid h\);
3. **integer CRT lift:** use the vanishing mixed difference of the actual
   integer carry matrix;
4. **carrier inverse:** show that a Young-critical exact-lift realization
   forces one characteristic-zero bounded-degree carrier already paid by
   the cross-prime theorem.

Any further purely finite-field q-label theorem is targeting the wrong
obstruction.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
