# C03 checkpoint 106 — native variance excess forces a root-private physical record progression, not merely an ambient heavy pair-score fibre

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED support-aware strengthening of checkpoints 102--103. Scalar eighth remains OPEN on a physical exact-score progression of full records.

Checkpoint 102 used the ambient pair-score population
\[
d_C
=
\#\{(u,v)\in A^2:P(u)+P(v)\equiv C\pmod p\}
\]
to obtain the sufficient bound
\[
\mu_C
\le n^{-2}d_C^2
\]
for the true score-fibre mass.

That implication is useful but lossy: its contrapositive only forces a heavy **ambient** binary-pair fibre, which need not itself carry the scalar obstruction.

The same block-diagonal argument gives a stronger support-aware inverse directly in the genuine record mass.

Let
\[
\boxed{
\mu_C
=
\sum_{q:C_+(q)=C}
b_q,
\qquad
b_q=\frac1{n^2N_{g(q)}}.
}
\tag{1}
\]

Then for the exact nonprincipal native variance at one assigned prime,
\[
\boxed{
\mathcal Q_{\rm np}
\le
p\left(\max_C\mu_C\right)^2.
}
\tag{2}
\]

Hence if
\[
\mathcal Q_{\rm np}
\ge
n^{-2+\delta-o(1)}
\]
and
\[
p=n^{2+o(1)},
\]
then
\[
\boxed{
\max_C\mu_C
\ge
n^{-2+\delta/2-o(1)}.
}
\tag{3}
\]

This is a genuine physical mass statement.

Since every record atom satisfies
\[
b_q\le n^{-2},
\]
the heavy score fibre contains at least
\[
\boxed{
n^{\delta/2-o(1)}
}
\tag{4}
\]
actual exact-level physical records.

Moreover the fixed-score record hypergraph has root degree \(M^{o(1)}\). Therefore it contains a root-private matching of the same polynomial exponent.

Finally, by the uniform exact binary-cubic two-sum theorem, one exact outer pair score supports only \(M^{o(1)}\) such records. Thus the matching may be thinned to
\[
\boxed{
n^{\delta/2-o(1)}
}
\tag{5}
\]
root-private records with pairwise distinct exact outer scores
\[
S,
\]
all satisfying
\[
S\equiv C_*\pmod p,
\]
while their exact inner scores are simultaneously
\[
S-t
\equiv C_*\pmod p.
\]

So a fixed-power scalar failure yields a **two-sided physical exact-score progression of full records**, not merely an ambient modular pair matching.

This supersedes checkpoint 103 as the preferred CRT/integer-lift successor.

## 1. Direct weighted score-fibre bound

Continue with checkpoint 102's fixed native score-shift operator
\[
M_{\chi,\tau}
=
\bigoplus_C M_{\chi,\tau;C},
\]
where
\[
M_{\chi,\tau;C}:
\mathcal H_C\to\mathcal H_{C+\tau}.
\]

For one block,
\[
\|M_{\chi,\tau;C}\|_{S_2}^2
\le
\mu_C\mu_{C+\tau}.
\]

Hence
\[
\|M_{\chi,\tau;C}\|_{\rm op}
\le
\sqrt{\mu_C\mu_{C+\tau}}
\le
\mu_{\max},
\]
where
\[
\mu_{\max}=\max_C\mu_C.
\tag{6}
\]

The direct-sum maximum gives
\[
\boxed{
\|M_{\chi,\tau}\|_{\rm op}
\le
\mu_{\max}.
}
\tag{7}
\]

For the actual normalized coefficient vector \(x_q=a_q/\sqrt{b_q}\),
\[
\|x\|_2\le1,
\]
so every fixed \((\chi,\tau)\) amplitude obeys
\[
\boxed{
|S_{\chi,\tau}|
\le
\mu_{\max}.
}
\tag{8}
\]

This remains true with every already-retained unit-modulus B09/carry modulation.

## 2. Sum the real spectral family

The exact nonprincipal variance is
\[
\mathcal Q_{\rm np}
=
\frac1{p-1}
\sum_{\chi\ne1}
\sum_{\tau\in\mathbf F_p}
|S_{\chi,\tau}|^2.
\]

Using (8),
\[
\mathcal Q_{\rm np}
\le
\frac{p-2}{p-1}
\cdot p
\cdot
\mu_{\max}^2
\le
p\mu_{\max}^2.
\]

This proves (2).

No ambient pair-score population has entered.

## 3. Contrapositive at the critical prime scale

Assume a fixed-power failure
\[
\mathcal Q_{\rm np}
\ge
n^{-2+\delta-o(1)}.
\]

Since
\[
p=n^{2+o(1)},
\]
(2) implies
\[
\mu_{\max}^2
\ge
n^{-4+\delta-o(1)}.
\]

Therefore
\[
\boxed{
\mu_{\max}
\ge
n^{-2+\delta/2-o(1)}.
}
\tag{9}
\]

Choose one heavy residue
\[
C_*.
\]

The corresponding physical record family
\[
\mathcal R_{C_*}
=
\{q:C_+(q)=C_*\}
\]
has true reciprocal-row mass at least (9).

## 4. Polynomially many actual records

Every conditional record has
\[
b_q=\frac1{n^2N_{g(q)}}\le n^{-2}.
\]

Thus
\[
|\mathcal R_{C_*}|
\ge
n^2\mu_{C_*}.
\]

Using (9),
\[
\boxed{
|\mathcal R_{C_*}|
\ge
n^{\delta/2-o(1)}.
}
\tag{10}
\]

This is already stronger in typing than checkpoint 103: every counted object is a record which genuinely participates in the fixed-level physical measure.

## 5. Both same-sign pair scores are retained

Write one record in the A03 same-sign pairing as
\[
q=(U,V),
\]
where
\[
U=(u_1,u_2),
\qquad
V=(v_1,v_2),
\]
and
\[
T(U)=P(u_1)+P(u_2),
\qquad
T(V)=P(v_1)+P(v_2).
\]

The exact nonzero level is fixed:
\[
\boxed{
T(U)-T(V)=t.
}
\tag{11}
\]

The assigned first prime satisfies
\[
p\mid t.
\tag{12}
\]

The native score residue condition
\[
C_+(q)=C_*
\]
means
\[
T(U)\equiv C_*\pmod p.
\]

By (11)--(12),
\[
\boxed{
T(V)\equiv C_*\pmod p
}
\tag{13}
\]
as well.

Thus each heavy-fibre record already carries an exact score pair
\[
\boxed{
(S,S-t),
\qquad
S\equiv C_*\pmod p.
}
\tag{14}
\]

No second pairing or auxiliary score coordinate is introduced.

## 6. Fixed-root degree of the heavy physical record family is subpower

Fix one physical root
\[
x\in A
\]
and one of the four record slots.

Suppose first that \(x\) lies in the outer pair \(U\).

The score-residue condition fixes its mate \(y\) by
\[
P(y)\equiv C_*-P(x)\pmod p.
\tag{15}
\]

This cubic congruence has at most three residue roots. Since
\[
M/p=n^{o(1)}
\]
at the critical scale, the number of physical mates \(y\in A\subset[1,M]\) is
\[
M^{o(1)}.
\tag{16}
\]

Once \(U=(x,y)\) is fixed, its exact integer score
\[
S=T(U)
\]
is fixed.

Then the inner pair must satisfy
\[
T(V)=S-t.
\tag{17}
\]

The uniform exact binary-cubic two-sum theorem gives only
\[
M^{o(1)}
\]
physical pairs \(V\) with score \(S-t\).

Therefore one fixed root in an outer slot belongs to only
\[
M^{o(1)}
\]
records of \(\mathcal R_{C_*}\).

The same argument works if the fixed root lies in an inner slot: first choose its inner mate from the cubic congruence, then the exact outer score is forced by adding \(t\).

Hence
\[
\boxed{
\Delta_{\rm root}(\mathcal R_{C_*})
\le
M^{o(1)}.
}
\tag{18}
\]

This is a statement about the full four-root record hypergraph, not merely the binary pair graph.

## 7. Root-private record matching

View
\[
\mathcal R_{C_*}
\]
as a 4-uniform hypergraph on the physical root set.

Its intersection graph has maximum degree
\[
M^{o(1)}
\]
by (18).

Greedy coloring/matching therefore yields an endpoint-disjoint subfamily
\[
\mathcal M_{C_*}
\subseteq
\mathcal R_{C_*}
\]
with
\[
\boxed{
|\mathcal M_{C_*}|
\ge
|\mathcal R_{C_*}|M^{-o(1)}
\ge
n^{\delta/2-o(1)}.
}
\tag{19}
\]

Every two records in \(\mathcal M_{C_*}\) are disjoint in all four physical roots.

## 8. Exact outer score has subpower record multiplicity

Fix one exact outer pair score
\[
S.
\]

The exact two-sum theorem gives
\[
M^{o(1)}
\]
possible outer pairs
\[
U
\]
with
\[
T(U)=S.
\]

For every such \(U\), the inner score is fixed:
\[
T(V)=S-t,
\]
and again there are only
\[
M^{o(1)}
\]
possible inner pairs.

Therefore
\[
\boxed{
\#\{q\in\mathcal R_{C_*}:T(U)=S\}
\le
M^{o(1)}.
}
\tag{20}
\]

The product of two subpower factors is still \(M^{o(1)}\).

## 9. Root-private distinct-score progression

Thin \(\mathcal M_{C_*}\) by exact outer score, keeping one record for each attained \(S\).

By (20), this loses only a subpower factor.

Hence there is a family
\[
\mathcal P_{C_*}
\]
of full physical records with
\[
\boxed{
|\mathcal P_{C_*}|
\ge
n^{\delta/2-o(1)}
}
\tag{21}
\]
such that:

1. all records are pairwise endpoint-disjoint;
2. their exact outer scores \(S_q\) are pairwise distinct;
3. every
   \[
   S_q\equiv C_*\pmod p;
   \]
4. every exact inner score is
   \[
   S_q-t;
   \]
5. hence also
   \[
   S_q-t\equiv C_*\pmod p.
   \]

Thus the scalar inverse has produced the two synchronized progressions
\[
\boxed{
\{S_q\},
\qquad
\{S_q-t\},
}
\tag{22}
\]
on the same root-private record matching.

## 10. Comparison with checkpoint 103

Checkpoint 103 starts from the weaker ambient implication
\[
\max_Cd_C\ge n^{\delta/4-o(1)}
\]
and extracts a binary pair matching.

Checkpoint 106 instead gives:

- exponent \(\delta/2\) rather than \(\delta/4\);
- actual weighted physical records;
- all four roots private;
- both exact same-sign scores;
- the original fixed level \(t\);
- direct compatibility with every later record-level B09/carry/row label.

Therefore checkpoint 106 should be used as the primary successor. Checkpoint 103 remains a valid weaker ambient corollary.

## 11. CRT / integer-lift consequences

For two distinct records
\[
q,q'\in\mathcal P_{C_*},
\]
their exact outer score difference satisfies
\[
\boxed{
p\mid S_q-S_{q'},
\qquad
0<|S_q-S_{q'}|\ll_P M^3.
}
\tag{23}
\]

The inner score difference is the same:
\[
(S_q-t)-(S_{q'}-t)
=
S_q-S_{q'}.
\tag{24}
\]

So any second genuine prime
\[
q_2\mid S_q-S_{q'}
\]
acts simultaneously on both same-sign pair levels of the two records.

This is strictly stronger than applying a second prime to one isolated binary pair.

The root-private property prevents a second-prime concentration from being explained by repeated reuse of one physical root.

## 12. Exact successor

The next theorem should act on the full record family \(\mathcal P_{C_*}\), not on ambient pair scores.

Two viable directions are now sharply typed.

### A. Second-prime / joint CRT

Show that a power-large subset of pairwise score differences admits a genuine second large prime whose simultaneous action on
\[
S_q,\quad S_q-t
\]
produces bounded/subpower full-record cells.

### B. Exact-score dispersion with native modulation

Exploit that the distinct progression values
\[
S_q=C_*+kp
\]
belong to root-private records and retain the original native product / B09 modulation. Prove that coherent source autocorrelation across this many exact score values is target-scale unless a previously paid return/theta structure appears.

No ambient exceptional exact-score branch and no local pair-score fibre remain.

## 13. Verdict

**PROVED:** scalar excess forces a heavy **weighted physical record** score fibre.

**PROVED:** that fibre contains \(n^{\delta/2-o(1)}\) root-private full records.

**PROVED:** after subpower thinning, their exact outer scores are pairwise distinct in one progression modulo \(p\), with synchronized inner scores shifted by the same fixed \(t\).

**NEXT:** joint second-prime/CRT or native-modulated exact-score dispersion on this full-record progression.
