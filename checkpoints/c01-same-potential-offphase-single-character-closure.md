# C01 checkpoint — same-potential / distinct-cofactor-phase branch is paid by single-character holonomy

**Status: PROVED target-scale weighted fourth-trace closure of the last full-potential cluster branch. Scalar eighth remains OPEN.**

C03 checkpoint 30 paid the same-potential / same-cofactor-phase diagonal and
left exactly
\[
P(q_0)=P(q_1),
\qquad
\lambda_{\rm cof}(q_0)\ne\lambda_{\rm cof}(q_1)
\tag{1}
\]
as the only unresolved branch inside a complete natural-potential cluster.

That checkpoint predates the physical **single-character quotient holonomy**
theorem.

Combining the two now closes (1) at the natural fourth-trace scale.

The two inputs are:

1. one fixed natural potential point carries total positive record mass
   \[
   \boxed{
   M_P\ll n^{-1+o(1)};
   }
   \tag{2}
   \]
2. for two distinct fixed source records \(q_0,q_1\), after fixing one
   physical target record \(r_0\), the actual one-character B09 holonomy
   condition leaves only
   \[
   \boxed{
   O(nM^{o(1)})
   }
   \tag{3}
   \]
   physical choices for the second target record \(r_1\) on the generic
   quotient-phase chart.

Since every physical conditional record has positive majorant
\[
b_q\le n^{-2+o(1)},
\tag{4}
\]
the target continuation mass in (3) is only
\[
n^{-1+o(1)}.
\]

The source same-\(P\) pair mass is also only \(n^{-1+o(1)}\) after summing
all potential points.

Multiplying the two savings gives
\[
\boxed{
n^{-2+o(1)}
}
\]
for the entire same-potential / distinct-phase fourth-trace branch.

No second character average is required.

---

## 1. Record masses and potential clusters

Let
\[
0\le b_q\le \beta=n^{-2+o(1)}
\]
be the physical positive majorants on one conditional scalar cell, and put
\[
\mu=\sum_q b_q\le1.
\tag{5}
\]

For a natural potential point
\[
P=(\Tau,k)
\]
define
\[
M_P=\sum_{q:P(q)=P} b_q.
\tag{6}
\]

C01's potential-cluster theorem proves
\[
\#\{q:P(q)=P\}\ll nM^{o(1)}.
\]
Therefore
\[
\boxed{
M_P\ll n^{-1+o(1)}
}
\tag{7}
\]
uniformly in \(P\).

This bound includes the explicit cofactor-phase resonance from the finer
potential/phase theorem; that resonance does not enlarge the full
potential-point cluster beyond the \(O(nM^{o(1)})\) scale.

Hence
\[
\begin{aligned}
\sum_P M_P^2
&\le
\left(\max_P M_P\right)
\sum_P M_P\\
&\le
\boxed{
n^{-1+o(1)}\mu.
}
\end{aligned}
\tag{8}
\]

---

## 2. The distinct-cofactor-phase source mass is smaller than (8)

For one potential point and phase, write
\[
M_{P,\lambda}
=
\sum_{\substack{q:P(q)=P\\
\lambda_{\rm cof}(q)=\lambda}}
b_q.
\]

The source branch of interest is
\[
\lambda_0\ne\lambda_1.
\]

Its total positive source-pair mass is
\[
\mathcal S_{\rm off}
=
\sum_P
\sum_{\lambda_0\ne\lambda_1}
M_{P,\lambda_0}M_{P,\lambda_1}.
\tag{9}
\]

By positivity,
\[
\mathcal S_{\rm off}
\le
\sum_P
\left(
\sum_\lambda M_{P,\lambda}
\right)^2
=
\sum_P M_P^2.
\]
Thus by (8),
\[
\boxed{
\mathcal S_{\rm off}
\le
n^{-1+o(1)}\mu.
}
\tag{10}
\]

No phase-support cardinality is used.

---

## 3. Actual one-character holonomy continuation

On the B09-generic quotient-phase chart put
\[
\theta(q,r)
=
\frac{\lambda(q,r)}{\mu(q,r)}.
\]

For a trace rectangle
\[
(q_0,q_1;r_0,r_1),
\]
the physical single multiplicative-character average survives exactly when
\[
\boxed{
\frac{
\theta(q_0,r_0)\theta(q_1,r_1)
}{
\theta(q_0,r_1)\theta(q_1,r_0)
}
=1.
}
\tag{11}
\]

Equivalently, for fixed distinct sources \(q_0,q_1\),
\[
F_{q_0,q_1}(r_1)
=
F_{q_0,q_1}(r_0),
\qquad
F_{q_0,q_1}(r)
=
\frac{\theta(q_1,r)}{\theta(q_0,r)}.
\tag{12}
\]

C04/C01's physical single-character holonomy theorem proves that
\(F_{q_0,q_1}\) is a nonconstant bounded-degree rational function for every
distinct generic source pair.  After denominators are removed, one level
set is a nonzero bounded-degree bivariate polynomial.

Therefore, on the \(n\times n\) physical target-root grid,
\[
\boxed{
\#\{
r_1:
\text{(11) holds for fixed }
q_0\ne q_1,r_0
\}
\ll nM^{o(1)}.
}
\tag{13}
\]

The source records in (1) are distinct automatically because their cofactor
phases are different.

---

## 4. Convert the target count to weighted continuation mass

By the single-record cap (4),
\[
\sum_{\substack{r_1:\\
\text{(11) holds}}}
b_{r_1}
\ll
nM^{o(1)}\,n^{-2+o(1)}
=
\boxed{
n^{-1+o(1)}.
}
\tag{14}
\]

Now sum the freely chosen first target record:
\[
\sum_{r_0} b_{r_0}\le\mu.
\]

Thus for every fixed distinct source pair,
the total physical target-pair mass surviving the actual one-character
average is
\[
\boxed{
\ll n^{-1+o(1)}\mu.
}
\tag{15}
\]

---

## 5. Full same-potential / distinct-phase fourth trace

Multiply (10) and (15):
\[
\begin{aligned}
\mathcal T_{\rm same\,P,\;off\,phase}
&\ll
\left(
n^{-1+o(1)}\mu
\right)
\left(
n^{-1+o(1)}\mu
\right)\\
&=
\boxed{
n^{-2+o(1)}\mu^2.
}
\end{aligned}
\tag{16}
\]

This is the natural beta-zero fourth-trace scale.

The argument uses the **actual one** multiplicative-character holonomy.
No independent second character is inserted.

---

## 6. Zero/undefined quotient-phase lanes

The holonomy theorem is stated on the generic nonzero phase/denominator
chart.

The complementary lanes do not reopen the cluster:

- first B09 phase zero has a two-sided \(O(n)\) physical chord degree;
- second B09 phase zero has a two-sided \(O(n)\) physical chord degree;
- vanishing crossed denominators are already separated by the existing
  B09/C02 generic cleanup;
- the finite exceptional potential/cofactor cell is already positively
  fourth-trace safe by C03 checkpoint 30.

Each \(O(n)\) target lane has weighted mass \(n^{-1+o(1)}\) by (4), so the
same source-pair estimate (10) again gives at most
\[
n^{-2+o(1)}\mu^2.
\]

Thus (16) covers the full physical same-potential branch after the standard
finite chart split.

---

## 7. Impact on the centered-residue potential decomposition

C03 checkpoints 28--30 partitioned the character-surviving source pairs
into:

1. nondegenerate Möbius branch;
2. single potential-axis degeneracies;
3. full potential point, same cofactor phase;
4. full potential point, different cofactor phases.

The previous C03 work pays (2) and (3).

Equation (16) now pays (4).

Therefore:
\[
\boxed{
\text{every full-potential coincidence is target-scale safe.}
}
\tag{17}
\]

The remaining centered-residue problem is no longer a potential-point
cluster issue.  It is the genuinely nondegenerate Möbius branch, together
with whatever separate global placement is required to connect that trace
back to the scalar covariance.

---

## 8. Why this is stronger than another fibre theorem

The source saving uses only the coarse potential mass cap
\[
M_P\ll n^{-1},
\]
which is sharp in scale.

The target saving uses the nonseparability of the actual paired B09 quotient
phase:
\[
F_{q_0,q_1}(r)
\text{ nonconstant}.
\]

Neither ingredient alone closes the branch:

- positive source clustering gives only \(n^{-1}\);
- single-character holonomy gives only \(n^{-1}\) target continuation.

Together they give exactly the missing second factor \(n^{-1}\).

This is the intended row-normalized use of the single-character theorem.

No scalar-eighth closure is claimed.
