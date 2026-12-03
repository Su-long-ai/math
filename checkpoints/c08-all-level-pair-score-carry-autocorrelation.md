# C08 checkpoint — all exact levels reduce to pair-score carry autocorrelation, with sharp \(nV_p\) square budget

**Status: PROVED all-level positive \(L^2\) budget + sharp abstract obstruction. Scalar eighth remains OPEN.**

C02 now proves, for one genuine exact nonzero level \(t\),
\[
U_C(t;G)\ll M^{o(1)}d_C,
\qquad
V_p:=\sum_C d_C^2,
\]
and consequently closes the fixed-\(t\) four-state block on every typical
critical prime.

C05 proves that the equal-level constraint itself can be represented by a
legitimate integer-carry Fourier coordinate without copying endpoints.

C08's carry-Fourier scope audit shows that these two facts do not by
themselves diagonalize a later four-state square across distinct exact
levels.

This checkpoint identifies the exact positive all-level quantity that
replaces the naive “number of \(t\)-values” loss.

For every residue pair-score plane \(C\), the exact-level populations are
majorized by the autocorrelation of the **integer pair-score carry
sequence** in that plane.  Using the existing exact pair-score divisor
theorem gives
\[
\boxed{
\sum_{\substack{t\ne0\\p\mid t}}
U_C(t;G)^2
\ll
M^{o(1)}d_C^3.
}
\tag{1}
\]

Summing \(C\),
\[
\boxed{
\sum_{\substack{t\ne0\\p\mid t}}
\sum_C U_C(t;G)^2
\ll
M^{o(1)}\,n\,V_p.
}
\tag{2}
\]

For a typical critical prime \(V_p\le n^{2+o(1)}\),
\[
\boxed{
\sum_{t\ne0,C}U_C(t;G)^2
\le
n^{3+o(1)}.
}
\tag{3}
\]

Thus exact-level aggregation costs at most one power \(n\) relative to the
fixed-level \(V_p\)-budget, not a full \(n^2\) menu of possible levels.

That remaining \(n\)-factor is nevertheless real at the level of the
current positive information: a unit-weight interval of exact pair-score
carries has autocorrelation energy \(\asymp d_C^3\), saturating (1).

Therefore any further all-level saving must use arithmetic non-additivity of
the **actual exact pair-score carry support**, or signed carry-frequency
cancellation.  It cannot follow from exact-pair-score fibre thinness alone.

---

## 1. Exact pair-score carry sequence

For an exact integer pair-score \(S\), let
\[
r(S)
=
\#\{(u,v)\in A^2:P(u)+P(v)=S\}.
\]

Fix a residue plane
\[
C\in\mathbf F_p.
\]

Write
\[
\boxed{
a_C(k)
=
r(C+pk),
\qquad
k\in\mathbf Z.
}
\tag{4}
\]

Then
\[
\boxed{
d_C
=
\sum_k a_C(k),
}
\tag{5}
\]
because \(d_C\) is the total physical pair-score population in the residue
class \(C\).

C02's exact-level translation identity says that a record of level
\[
t=pK
\]
joins exact pair-scores
\[
S
\quad\text{and}\quad
S-pK.
\]

Therefore before row or live-mask deletion,
\[
\boxed{
U_C(pK)
\le
A_C(K)
:=
\sum_k a_C(k)a_C(k-K).
}
\tag{6}
\]

Any original row dyadic \(G\) only deletes records, so
\[
U_C(pK;G)\le A_C(K).
\tag{7}
\]

Thus the entire exact-level problem inside one residue plane is one
one-dimensional additive autocorrelation problem.

---

## 2. Nonexceptional pair-score fibres

The exact cubic two-sum divisor theorem gives one global exceptional exact
score \(S_0\) at most.

Away from \(S_0\),
\[
\boxed{
r(S)\le D,
\qquad
D=M^{o(1)}.
}
\tag{8}
\]

Suppose first the residue class \(C\) does not contain \(S_0\).  Then
\[
\|a_C\|_\infty\le D.
\]

Hence
\[
\|a_C\|_2^2
\le
D\|a_C\|_1
=
Dd_C.
\tag{9}
\]

By Young,
\[
\|a_C*\widetilde a_C\|_2
\le
\|a_C\|_1\|a_C\|_2.
\]

Squaring,
\[
\boxed{
\sum_K A_C(K)^2
\le
D d_C^3.
}
\tag{10}
\]

Deleting \(K=0\) only improves the estimate.

---

## 3. The unique exceptional exact score does not worsen the cubic bound

Now suppose
\[
S_0=C+pk_0
\]
belongs to this residue plane.

Write
\[
a_C
=
E\,\delta_{k_0}+b,
\]
where
\[
E=r(S_0)\le n,
\qquad
\|b\|_\infty\le D.
\]

Also
\[
E+\|b\|_1=d_C.
\]

For
\[
K\ne0,
\]
the exceptional score cannot pair with itself.  Therefore
\[
A_C(K)
=
E\,b(k_0-K)
+
E\,b(k_0+K)
+
(b*\widetilde b)(K).
\tag{11}
\]

Using
\[
(x+y+z)^2\le3(x^2+y^2+z^2),
\]
\[
\sum_{K\ne0}A_C(K)^2
\ll
E^2\|b\|_2^2
+
\|b*\widetilde b\|_2^2.
\tag{12}
\]

Now
\[
\|b\|_2^2\le D\|b\|_1\le Dd_C,
\]
and
\[
\|b*\widetilde b\|_2^2
\le
D d_C^3.
\]

Since
\[
E\le d_C,
\]
the first term also obeys
\[
E^2Dd_C\le Dd_C^3.
\]

Hence
\[
\boxed{
\sum_{K\ne0}A_C(K)^2
\ll
D d_C^3
}
\tag{13}
\]
uniformly, including the exceptional exact score.

Combining (7) and (13) proves (1).

---

## 4. Sum over residue score planes

The genuine pair-score residue population satisfies
\[
\sum_C d_C=n^2.
\]

On the retained first-prime injective root core,
for fixed \(u\) and residue \(C\), the equation
\[
P(v)\equiv C-P(u)\pmod p
\]
has only \(M^{o(1)}\) physical choices for \(v\).  Hence
\[
\boxed{
d_C\le nM^{o(1)}.
}
\tag{14}
\]

Therefore
\[
\sum_C d_C^3
\le
(\max_Cd_C)\sum_Cd_C^2
\le
nM^{o(1)}V_p.
\tag{15}
\]

Summing (1),
\[
\boxed{
\sum_{t\ne0,C}
U_C(t;G)^2
\ll
M^{o(1)}nV_p.
}
\tag{16}
\]

This is (2).

For typical critical primes,
\[
V_p\le n^{2+o(1)},
\]
so (3) follows.

---

## 5. Exact interpretation of the remaining factor \(n\)

The fixed-\(t\) theorem uses
\[
\sum_CU_C(t;G)^2\ll M^{o(1)}V_p.
\]

The all-\(t\) estimate is
\[
\sum_{t,C}U_C(t;G)^2
\ll
M^{o(1)}nV_p.
\]

Thus the entire positive exact-level participation ratio is at most
\[
\boxed{n^{1+o(1)}.}
\tag{17}
\]

This is a genuine structural improvement over counting possible exact levels,
which can be polynomially larger.

But it is still one full power too large for a proof that needs the fixed-\(t\)
budget unchanged after exact-level synthesis.

---

## 6. Sharp interval-carry model

The factor \(d_C^3\) in (1) cannot be improved from the current hypotheses.

Take an abstract exact pair-score carry sequence
\[
a(k)=1_{\{0,\ldots,m-1\}}(k).
\]

Then

- every exact pair-score fibre has size \(1\);
- total residue-plane population is
  \[
  d=m;
  \]
- for
  \[
  |K|<m,
  \]
  \[
  A(K)=m-|K|.
  \]

Therefore
\[
\sum_{K\ne0}A(K)^2
=
2\sum_{j=1}^{m-1}j^2
=
\boxed{
\frac{(m-1)m(2m-1)}3
}
\tag{18}
\]
and hence
\[
\boxed{
\sum_{K\ne0}A(K)^2
=
\left(\frac23+o(1)\right)m^3.
}
\tag{19}
\]

So even with **perfect exact-score fibre \(1\)**, an interval of carry
values saturates the \(d^3\) scale.

The missing saving is therefore exactly a restriction on additive structure
of the carry support, not on fibre multiplicity.

---

## 7. Relation to carry Fourier

For
\[
A(K)=\sum_ka(k)a(k-K),
\]
Fourier gives
\[
\sum_KA(K)^2
=
\int_0^1
\left|
\sum_ka(k)e(k\theta)
\right|^4d\theta.
\tag{20}
\]

Thus the all-level participation is literally the fourth moment of the
integer pair-score carry transform.

The interval model is the Dirichlet-kernel extremizer.

This gives a precise signed successor:

> prove that the physical exact pair-score carry sequences arising from the
> cubic root set cannot have interval-like fourth moment on the scalar-excess
> carrier, after the already-retained row/code/first-prime restrictions.

C05's carry Fourier coordinate is exactly the right physical transform for
that question.

---

## 8. What this does and does not globalize

**Proved:**

- all exact levels inside one pair-score residue plane are controlled by one
  carry autocorrelation;
- the all-level state-plane \(L^2\) budget loses at most one power \(n\);
- that one power is sharp under the current positive assumptions.

**Not proved:**

- that the scalar four-state object is exactly
  \[
  \sum_t\sum_CU_C(t)^2;
  \]
- that the remaining factor \(n\) can be removed;
- that C02's fixed-\(t\) point--curve estimate can be summed globally without
  further proof-order work.

So this checkpoint complements, rather than supersedes, the carry-Fourier
scope audit.

---

## 9. Next

The exact remaining all-level alternatives are now:

1. **signed carry-frequency route:** use the legitimate C05 carry Fourier
   coordinate before the four-state square and prove a physical fourth-moment
   saving over the interval/Dirichlet extremizer;
2. **carry-support inverse:** if
   \[
   \sum_tU_C(t)^2
   \]
   is near \(d_C^3\), extract a long/high-additive-energy exact pair-score
   carry set and attack it with the existing integer pair-score divisor /
   resultant machinery;
3. **level-diagonal scalar identity:** prove that the actual scalar lower
   needs only the diagonal
   \[
   \sum_t\mathcal E_t,
   \]
   eliminating the cross-level issue structurally.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
