# Adversarial closure verifier — transverse-prime crossed-\(\mu\) hyperbola cannot exactify from the same divisors

**Audited branch:** \`research/incidence-closure-no-prime-menu\`, especially
\`incidence-closure-transverse-prime-crossed-mu-hyperbola.md\`.

**Status:** fixed-\(q\) hyperbola geometry survives; the proposed “multi-\(q\) exactification” exit is blocked by exact common-factor absorption. The unrestricted scalar eighth remains OPEN.

The latest incidence branch proves the genuine characteristic-zero identity

\[
\boxed{
M_1^2-M_2^2
=
-4\,\frac{d_{23}}{h},
}
\tag{1}
\]

where

\[
h=P(a_1)-P(a_0)\ne0,
\qquad
d_{23}=P(a_3)-P(a_2).
\]

For the two root-disjoint transverse B09 rectangles, the genuine integer increments are

\[
\Delta_1=d_{23}-h,
\tag{2}
\]

and

\[
\Delta_2=-(h+d_{23}).
\tag{3}
\]

A transverse prime \(q\) on the first branch satisfies \(q\mid\Delta_1\), and one on the second satisfies \(q\mid\Delta_2\).

The fixed-prime conclusions

\[
M_1^2-M_2^2\equiv -4\pmod q
\]

or

\[
M_1^2-M_2^2\equiv +4\pmod q
\]

are correct.

What fails is the suggestion that accumulating many such primes on the same physical source point can force the corresponding hyperbola in characteristic zero.

---

## 1. First transverse branch: the hyperbola numerator is exactly the old increment

From (1),

\[
M_1^2-M_2^2+4
=
-4\frac{d_{23}}h+4
=
4\frac{h-d_{23}}h.
\]

Using \(\Delta_1=d_{23}-h\),

\[
\boxed{
M_1^2-M_2^2+4
=
-4\frac{\Delta_1}{h}.
}
\tag{4}
\]

Every genuine transverse prime on this branch satisfies

\[
q\mid\Delta_1,
\qquad
q\nmid h
\]

on the root/score-injective chart.

Therefore the congruence

\[
M_1^2-M_2^2\equiv -4\pmod q
\]

holds for the completely tautological reason that \(q\) divides the exact numerator \(\Delta_1\) already present in (4).

---

## 2. Second transverse branch is identical

Using

\[
\Delta_2=-(h+d_{23}),
\]

equation (1) gives

\[
M_1^2-M_2^2-4
=
-4\frac{d_{23}+h}{h}.
\]

Hence

\[
\boxed{
M_1^2-M_2^2-4
=
4\frac{\Delta_2}{h}.
}
\tag{5}
\]

Again every genuine transverse prime on this branch satisfies

\[
q\mid\Delta_2,
\qquad
q\nmid h.
\]

Thus the congruence to the \(+4\) hyperbola is likewise inherited from one already-known integer factor.

---

## 3. Prime-product exactification is impossible on a nonzero branch

Consider branch 1.

Reduce

\[
-4\frac{\Delta_1}{h}
\]

to lowest terms.  Because every retained transverse \(q\) is a unit on \(h\), every such \(q\) remains in the reduced numerator.

If the exact hyperbola does **not** hold, then

\[
\Delta_1\ne0.
\]

The product of all distinct genuine transverse primes attached through

\[
q\mid\Delta_1
\]

satisfies

\[
\boxed{
\prod q
\le
\operatorname{rad}(|\Delta_1|)
\le
|\Delta_1|.
}
\tag{6}
\]

The reduced numerator in (4) contains those same prime factors.

Therefore a CRT/rational-reconstruction condition of the form

\[
\prod q
>
\left|
\operatorname{num}
\left(
M_1^2-M_2^2+4
\right)
\right|
\]

cannot be triggered merely from the actual transverse divisors of \(\Delta_1\).

The same proof applies to branch 2 with \(\Delta_2\).

Hence

\[
\boxed{
\text{many transverse primes on one sign branch}
\not\Rightarrow
M_1^2-M_2^2=\mp4
\text{ exactly}.
}
\tag{7}
\]

This is the same structural obstruction as the verifier's earlier fresh-row correction

\[
2t-3ZQ=d\Phi:
\]

a family of primes cannot exactify a relation when all of their divisibility is inherited from one common low-height factor already sitting in that relation.

---

## 4. Even a common physical subset across many \(q\)'s does not fix the issue

Suppose the same actual C4 source state is marked by several transverse primes

\[
q_1,\ldots,q_J
\]

all on branch 1.

Then

\[
q_1\cdots q_J\mid\Delta_1.
\]

This produces a large divisor packet in the genuine physical increment, but it does not create a new independent equation.

Likewise a common subset of many source states, each lying in the same \(q_j\)-marked class, only says their corresponding \(\Delta_1\)'s share those divisors.

It does not promote

\[
M_1^2-M_2^2=-4
\]

unless some additional physical integer, not identically carrying the factor \(\Delta_1\), is also annihilated by the same primes.

Thus a higher-order subset intersection theorem cannot repair the exactification by itself.

---

## 5. What survives from the transverse-prime theorem

The important fixed-prime geometry remains fully valid.

For one fixed genuine transverse prime \(q\),

\[
\boxed{
M_1^2-M_2^2=-4
\quad\text{in }\mathbf F_q
}
\]

or

\[
\boxed{
M_1^2-M_2^2=+4
\quad\text{in }\mathbf F_q
}
\]

on the corresponding sign branch.

Therefore the source-\(\mu\) plane is cut from \(p^2\)-scale dimension to a degree-two \(O(q)\)-point curve at that measuring prime.

This is a real finite-field payment.

What is unavailable is only the attempted conversion

\[
\text{many moving }q
\quad\Longrightarrow\quad
\text{one exact characteristic-zero hyperbola}.
\]

---

## 6. Consequence for the four proposed aggregation exits

The latest incidence note listed four possible ways to aggregate the moving-\(q\) hyperbola.

### 1. Rich fixed-\(q\) retention

**Still viable.**

If a power fraction of the original weighted C4 mass is carried by one or a controlled family of fixed \(q\)'s, the \(O(q)\) hyperbola cut is genuine and can be combined with the existing cross-prime / rich-carrier ledger.

### 2. Multi-\(q\) exactification

**Blocked in the stated form.**

The same primes are divisors of the same exact increment \(\Delta_i\), and the hyperbola error is exactly \(\Delta_i/h\).

### 3. Prefix-predicted \(q\)

**Still viable.**

A short aggregate menu of transverse prime names would allow the fixed-\(q\) bound to be summed without restoring the full bank factor.

### 4. Same-\(q\) second equation

**Now the strongest algebraic successor.**

If the same measuring \(q\) annihilates another independent physical function \(J\) whose primitive part is not divisible by \(\Delta_i\), then the pair

\[
\Delta_i\equiv0\pmod q,
\qquad
J\equiv0\pmod q
\]

can create a true two-coordinate inverse-sieve / resultant gain.

This is precisely the missing primitive condition.

---

## 7. Primitive acceptance test for the next native relation

Let the first branch be fixed.

Any proposed same-\(q\) second relation

\[
q\mid J(\text{physical C4 state})
\]

should be reduced modulo the ideal generated by the already-known increment

\[
\Delta_1=d_{23}-h.
\]

If

\[
J=\Delta_1\,K
\]

identically on the physical component, then the second relation is not new.

A valid successor must have a primitive residue

\[
\boxed{
J\bmod(\Delta_1)\ne0
}
\tag{8}
\]

on the relevant characteristic-zero component.

Equivalently, after eliminating the already-forced common factor, the resultant / Jacobian must remain nonzero.

The second branch has the identical test with \(\Delta_2\).

This gives a concrete adversarial filter for every future “second native equation”.

---

## 8. Relation to the complete-projector/B09 rank-three no-go

The verifier has independently proved that on the unrestricted fixed-level pair variety

\[
(C_1,s,H_{\rm B09})
\]

has differential rank three.

So one extra genuine physical equation is already known to be necessary for deterministic observable intertwining.

The present note sharpens what that equation must look like on the transverse-C4 route:

> it cannot be another congruence whose divisibility is inherited solely from the same transverse increment \(\Delta_i\).

The selector must be primitive relative to \(\Delta_i\).

---

## 9. Verifier verdict

**SURVIVES**

- exact identity
  \[
  M_1^2-M_2^2=-4d_{23}/h;
  \]
- fixed-\(q\) hyperbola cuts
  \[
  X^2-Y^2=\pm4;
  \]
- \(O(q)\) field support at one retained measuring prime;
- rich-fixed-\(q\), prefix-predicted-\(q\), and same-\(q\)-second-equation exits.

**FALSE SHORTCUT**

\[
\boxed{
\text{enough transverse primes }q\mid\Delta_i
\Longrightarrow
X^2-Y^2=\pm4
\text{ in characteristic zero}.
}
\]

The hyperbola error is exactly a scalar multiple of the same \(\Delta_i\).

**LIVE P0**

Find a same-\(q\) second physical relation whose primitive part survives modulo \((\Delta_i)\), or prove weighted fixed-\(q\) retention on the lawful hollow-C4 edge set.

The unrestricted scalar eighth estimate remains OPEN.
