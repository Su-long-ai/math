# C03 checkpoint 110 — frozen \(p\times q\) strips have one common second-lift function and a \(pq\)-valued carry cocycle

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED exact two-prime carry reduction on the near-extremal CRT column core. Scalar eighth remains OPEN on the integer second-lift graph.

C02 \`15f6bb6c\` reduces the last fixed-\(\tau\) matching loss to additive near-extremality of the q-column/native-score set
\[
J\subset\mathbf F_q,
\qquad
E_+(J)\ge K^{3-o(1)}.
\]

It then writes the two exact score shores as
\[
s_{i,C}=C+qk_{i,C},
\qquad
s_{i',C}=C+qk_{i',C},
\]
and correctly notes that the common exact level only gives
\[
k_{i,C}-k_{i',C}=\text{constant}.
\]

The fixed first-prime rows contain one further exact restriction.

Choose additive CRT lifts
\[
a_i\equiv i\pmod p,\qquad a_i\equiv0\pmod q,
\]
and
\[
b_C\equiv0\pmod p,\qquad b_C\equiv C\pmod q.
\]

Then every literal score in the frozen CRT array has a unique integer representation
\[
\boxed{
s_{i,C}=a_i+b_C+pqL_C
}
\tag{1}
\]
for one integer second lift \(L_C\).

For the companion row \(i'\), the fixed exact nonzero level
\[
s_{i,C}-s_{i',C}=h
\]
forces
\[
\boxed{
s_{i',C}
=
a_{i'}+b_C+pq(L_C-\ell_0)
}
\tag{2}
\]
with one constant integer
\[
\ell_0
=
\frac{h-(a_i-a_{i'})}{pq}.
\tag{3}
\]

Thus **all column-dependent exact carry information on both shores is one and the same integer function**
\[
\boxed{
L:J\to\mathbb Z.
}
\tag{4}
\]

There are not two independent carry profiles.

Moreover every q-additive quadruple in \(J\) has an exact score defect which is automatically a multiple of \(pq\).

Using canonical representatives
\[
0\le b_C<pq,
\]
if
\[
C_1+C_2=C_3+C_4
\quad\text{in }\mathbf F_q,
\]
then
\[
\boxed{
b_{C_1}+b_{C_2}-b_{C_3}-b_{C_4}
=
pq\,\omega,
\qquad
\omega\in\{-1,0,1\}.
}
\tag{5}
\]

Hence
\[
\boxed{
s_{i,C_1}+s_{i,C_2}-s_{i,C_3}-s_{i,C_4}
=
pq\left(
\omega+
L_{C_1}+L_{C_2}-L_{C_3}-L_{C_4}
\right).
}
\tag{6}
\]

The companion shore has **the identical defect**:
\[
\boxed{
s_{i',C_1}+s_{i',C_2}-s_{i',C_3}-s_{i',C_4}
=
s_{i,C_1}+s_{i,C_2}-s_{i,C_3}-s_{i,C_4}.
}
\tag{7}
\]

So C02's residual is now precisely:

\[
\boxed{
\text{subpower-doubling }J
+
\text{one common integer graph }L(C)
+
\text{bounded CRT wrap }\omega.
}
\tag{8}
\]

This is a useful exact bridge between the modular column-energy inverse and any characteristic-zero score/carry argument.

It also gives a clean dichotomy on the near-extremal column core:

1. many q-additive quadruples satisfy
   \[
   \omega+\Delta L=0,
   \]
   hence the **exact integer score set itself has high additive energy**;
2. or a positive proportion of the q-additive energy carries a nonzero exact defect
   \[
   pq\,m,\qquad m\ne0.
   \]

The first branch is an exact-score additive-structure branch. The second is the genuinely wild-lift branch which any remaining word/native strictness theorem must detect.

No finite-field-only theorem can distinguish these two branches because both have the same q-column additive relations.

---

## 1. Additive CRT coordinates

Fix distinct root-scale primes
\[
p\ne q.
\]

For each fixed p-row residue \(i\), choose an integer
\[
a_i
\]
with
\[
a_i\equiv i\pmod p,
\qquad
a_i\equiv0\pmod q.
\]

For each q-column residue
\[
C\in\mathbf F_q,
\]
choose the canonical integer
\[
b_C\in[0,pq)
\]
with
\[
b_C\equiv0\pmod p,
\qquad
b_C\equiv C\pmod q.
\]

Every actual pair score in the CRT cell \((i,C)\) satisfies
\[
s\equiv a_i+b_C\pmod{pq}.
\]

Hence there is a unique integer \(L\) with
\[
s=a_i+b_C+pqL.
\]

On a frozen single-pair CRT matrix each occupied cell contains one actual binary pair, so for the selected column set \(J\) we may write its lift as
\[
L_C.
\]

This proves (1).

---

## 2. The companion row has the same varying lift

Let the second fixed p-row be \(i'\), and suppose the whole strip has one exact vertical level
\[
s_{i,C}-s_{i',C}=h
\]
with
\[
q\mid h,\qquad p\nmid h.
\]

Write
\[
s_{i',C}
=
a_{i'}+b_C+pqL'_C.
\]

Subtract from (1):
\[
h
=
(a_i-a_{i'})
+
pq(L_C-L'_C).
\]

The left side and the first term are independent of \(C\). Therefore
\[
\boxed{
L_C-L'_C=\ell_0
}
\tag{9}
\]
for one fixed integer \(\ell_0\).

This is (2)--(3).

Thus any additive or higher difference of the lift profile is identical on the two shores:
\[
\Delta^rL'
=
\Delta^rL
\qquad(r\ge1).
\tag{10}
\]

This is stronger than merely saying the two exact score sets are translates by \(h\): it identifies their CRT second-lift coordinates pointwise.

---

## 3. q-additive quadruples have only three CRT wrap types

Take
\[
C_1,C_2,C_3,C_4\in\{0,\dots,q-1\}
\]
with
\[
C_1+C_2-C_3-C_4\equiv0\pmod q.
\]

Because each \(b_C\) is \(0\pmod p\),
\[
b_{C_1}+b_{C_2}-b_{C_3}-b_{C_4}
\equiv0\pmod p.
\]

Because \(b_C\equiv C\pmod q\), the same difference is \(0\pmod q\).

Hence it is divisible by \(pq\).

Also every \(b_C\in[0,pq)\), so
\[
-2pq
<
b_{C_1}+b_{C_2}-b_{C_3}-b_{C_4}
<
2pq.
\]

Therefore the quotient is one of
\[
\boxed{
\omega\in\{-1,0,1\}.
}
\tag{11}
\]

This proves (5).

The wrap \(\omega\) is determined completely by the four q-columns and the fixed CRT representative convention. It is not a new free label.

---

## 4. Exact defect cocycle

Insert (1):
\[
\begin{aligned}
&s_{i,C_1}+s_{i,C_2}-s_{i,C_3}-s_{i,C_4}
\\
&=
(b_{C_1}+b_{C_2}-b_{C_3}-b_{C_4})
\\
&\quad
+pq(L_{C_1}+L_{C_2}-L_{C_3}-L_{C_4}),
\end{aligned}
\]
because the two \(a_i\)'s cancel against the other two.

Using (5):
\[
\boxed{
D(C_1,C_2,C_3,C_4)
=
pq\bigl(\omega+\Delta_2L\bigr),
}
\tag{12}
\]
where
\[
\Delta_2L
=
L_{C_1}+L_{C_2}-L_{C_3}-L_{C_4}.
\]

On the companion row, replacing every \(L_C\) by
\[
L_C-\ell_0
\]
does not change \(\Delta_2L\).

Therefore the exact defect is identical on the two shores, proving (7).

---

## 5. Equivalent one-row carry congruence

If instead one writes
\[
s_{i,C}=C+qk_{i,C}
\]
with \(C\) represented in \([0,q)\), then fixed p-row membership gives
\[
C+qk_{i,C}\equiv i\pmod p.
\]

Hence
\[
\boxed{
k_{i,C}
\equiv
q^{-1}(i-C)
\pmod p.
}
\tag{13}
\]

For a q-additive quadruple with
\[
C_1+C_2-C_3-C_4=mq,
\qquad
m\in\{-1,0,1\},
\]
(13) yields
\[
\boxed{
k_1+k_2-k_3-k_4
\equiv
-m
\pmod p.
}
\tag{14}
\]

Thus
\[
m+k_1+k_2-k_3-k_4
\]
is divisible by \(p\), which is exactly (12) in the one-row carry convention.

So the second-prime p-row does constrain the carry profile: its additive defect is fixed modulo p by the q-wrap.

---

## 6. Exact-score energy branch

Let
\[
S=\{s_{i,C}:C\in J\}.
\]

Distinct columns give distinct exact scores, because equality of exact scores implies equality modulo q.

Therefore
\[
|S|=|J|=K.
\]

Let
\[
E_{\rm joint}^{0}
\]
be the number of q-additive quadruples in \(J\) for which
\[
D(C_1,C_2,C_3,C_4)=0.
\]

By (12),
\[
D=0
\iff
\omega+\Delta_2L=0.
\]

But \(D=0\) is precisely
\[
s_1+s_2=s_3+s_4.
\]

Hence
\[
\boxed{
E_{\rm joint}^{0}
=
E_+(S),
}
\tag{15}
\]
the ordinary exact integer additive energy of the score set \(S\).

Therefore if the near-extremal q-column energy
\[
E_+(J)\ge K^{3-o(1)}
\]
is mostly carried by zero cocycle,
\[
E_+(S)\ge K^{3-o(1)}.
\]

Balog--Szemerédi--Gowers in the torsion-free group \(\mathbb Z\) then produces
\[
S'\subset S,
\qquad
|S'|=K^{1-o(1)},
\]
with
\[
\boxed{
|S'-S'|
\le
K^{o(1)}|S'|.
}
\tag{16}
\]

So the first branch really does lift the modular low-doubling core to a characteristic-zero low-doubling exact-score core.

This does not by itself close the scalar problem: the existing rank-one/rank-two integer progression theorems pay low active rank, while high-rank small-doubling carriers remain a separate structure problem.

But the branch is now correctly typed.

---

## 7. Nonzero-cocycle branch

If
\[
E_+(S)
\le
K^{3-\eta}
\]
while
\[
E_+(J)\ge K^{3-o(1)},
\]
then a fixed-power fraction of the q-additive quadruples have
\[
\boxed{
D=pq\,m\ne0.
}
\tag{17}
\]

The exact integer \(m\) is the nontrivial second-lift curvature
\[
m=\omega+\Delta_2L.
\]

This is information invisible to every theorem using only:

- q-column residues;
- fixed native shift \(\tau\);
- q-native product labels;
- one-prime two-port finite-field geometry.

It is exactly the characteristic-zero coordinate which a successful cross-prime strictness theorem must retain.

The C08 literal-integer-\(h\) dispersion fixture is consistent with this branch: its q-residue center shifts repeat, while the genuine word labels disperse once the full integer CRT realization is imposed.

Checkpoint 110 does not claim that the word label is a function of \(m\); that remains the next arithmetic interface to prove.

---

## 8. Why the original integer Fourier does not automatically solve the branch

The dual-prime integer-curl Fourier variable acts on
\[
L_{ij}-L_{i'j}.
\]

On the common-translate strip this equals the constant
\[
\ell_0
\]
for every column.

Therefore the original two-row inner product removes the varying \(L_C\) and sees only a global phase.

So one cannot claim a free extra Fourier saving from (12).

The point of checkpoint 110 is structural, not spectral:

> it identifies the exact characteristic-zero object which must enter any next strictness theorem.

---

## 9. Updated stability split

Combining C02 \`15f6bb6c\` with checkpoint 110:

### Column-energy deficit

If
\[
E_+(J)\le K^{3-\eta},
\]
C02 already gives a \(K^{-\eta}\) word-level strictness gain.

### Near-extremal columns + exact-score structure

If
\[
E_+(J)\ge K^{3-o(1)}
\]
and
\[
E_+(S)\ge K^{3-o(1)},
\]
there is a characteristic-zero exact-score core of subpower doubling.

### Near-extremal columns + lift curvature

If
\[
E_+(J)\ge K^{3-o(1)}
\]
but
\[
E_+(S)\le K^{3-\eta},
\]
then a power proportion of the q-additive quadruples has a nonzero
\[
pq\text{-divisible exact defect}.
\]

Thus the whole residual is now reduced to two characteristic-zero branches. No purely q-finite-field branch remains.

---

## 10. Exact successor

The two next theorems should be separated.

1. **Exact-score low-doubling branch.**  
   Refine the existing integer progression/rank theorem from rank \(\le2\) to the specific score set supplied by one root-private CRT strip, or show that high active Freiman rank produces native/word dispersion.

2. **Nonzero lift-curvature branch.**  
   Relate
   \[
   m=\omega+\Delta_2L
   \]
   to one genuine nonseparable two-port/return coordinate before the center-pair Cauchy synthesis. A bounded fibre or square-function theorem in \(m\) would recover the missing strictness.

No additional one-prime local fibre theorem is relevant.

---

## 11. Verdict

**PROVED:** both shores of a frozen CRT strip share one column-dependent second-lift function \(L_C\) up to constant translate.

**PROVED:** every q-additive quadruple has exact score defect
\[
pq(\omega+\Delta_2L)
\]
with \(\omega\in\{-1,0,1\}\).

**PROVED:** zero cocycle is exactly the additive energy of the literal exact-score set.

**CONSEQUENCE:** the C02 low-doubling residue obstruction splits into an exact-score low-doubling branch and a genuinely nonzero characteristic-zero lift-curvature branch.
