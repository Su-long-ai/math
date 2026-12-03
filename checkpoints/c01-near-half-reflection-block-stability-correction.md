# C01 correction — thin switching row near the half-plane threshold gives two almost reflection-stable blocks, not long translation chains

**Status: PROVED stability correction to the broad-pair-score routing checkpoint. Scalar eighth remains OPEN.**

Let \(S\subset \mathbf F_p\), \(|S|=n\), and for pair-score values \(C,D\) define
\[
X_C=\{a\in S:C-a\in S\},\qquad
X_D=\{a\in S:D-a\in S\}.
\]
Thus
\[
d_C=|X_C|,\qquad d_D=|X_D|.
\]
Put
\[
\tau=D-C\ne0,\qquad
N_\tau=\#\{(x,y)\in S^2:x-y=\tau\}.
\]

The previous checkpoint proves
\[
|X_C\cap X_D|
\ge d_C+d_D-n
\]
and injects \(X_C\cap X_D\) into the switching row, hence
\[
d_C+d_D-n\le N_\tau.
\]

The present note records the correct near-equality geometry.

## 1. Exact four-piece decomposition

Write
\[
I=X_C\cap X_D,
\]
\[
A=X_C\setminus X_D,\qquad
B=X_D\setminus X_C,
\]
\[
E=S\setminus(X_C\cup X_D).
\]
Then
\[
S=A\sqcup B\sqcup I\sqcup E
\]
and
\[
|I|-|E|=d_C+d_D-n.
\tag{1}
\]

Indeed
\[
d_C+d_D
=|A|+|B|+2|I|
=n-|E|+|I|.
\]

Since
\[
|I|\le N_\tau,
\]
equation (1) also gives
\[
\boxed{|E|\le N_\tau-(d_C+d_D-n).}
\tag{2}
\]
In particular, if the broad-plane inequality is nearly saturated and \(N_\tau\) is small, then both \(I\) and \(E\) are small.

## 2. The exclusive C-block is almost invariant under the C-reflection

Let
\[
R_C(a)=C-a.
\]
Because \(X_C\) is exactly \(R_C\)-invariant,
\[
R_C(X_C)=X_C.
\]
Since
\[
A=X_C\setminus I,
\]
we have
\[
R_C(A)=X_C\setminus R_C(I).
\]
Therefore
\[
\boxed{
|A\triangle R_C(A)|
=
|I\triangle R_C(I)|
\le 2|I|
\le 2N_\tau.
}
\tag{3}
\]

Likewise, with
\[
R_D(a)=D-a,
\]
\[
\boxed{
|B\triangle R_D(B)|
\le2|I|
\le2N_\tau.
}
\tag{4}
\]

So the two large exclusive pieces are separately almost reflection-stable.

## 3. Quantitative near-half regime

Assume
\[
d_C,d_D\ge \frac n2-\varepsilon n
\]
and
\[
N_\tau\le \eta n.
\]
Then
\[
d_C+d_D-n\ge -2\varepsilon n.
\]
From (1)--(2),
\[
|I|\le\eta n,
\qquad
|E|=|I|-(d_C+d_D-n)
\le(\eta+2\varepsilon)n.
\tag{5}
\]
Moreover
\[
|A|
=d_C-|I|
\ge
\left(\frac12-\varepsilon-\eta\right)n,
\tag{6}
\]
and similarly
\[
|B|
\ge
\left(\frac12-\varepsilon-\eta\right)n.
\tag{7}
\]
Equations (3)--(4) show
\[
|A\triangle R_C(A)|\le2\eta n,
\qquad
|B\triangle R_D(B)|\le2\eta n.
\tag{8}
\]

Thus a thin switching row near the sharp \(n/2\) threshold forces:

- two large almost-disjoint blocks \(A,B\);
- \(A\) almost closed under \(a\mapsto C-a\);
- \(B\) almost closed under \(a\mapsto D-a\);
- only \(O((\varepsilon+\eta)n)\) exceptional score points.

This is the stable structure actually supported by the sharp control family.

## 4. Why long alternating chains do not follow

The composition
\[
R_D R_C(a)=a+\tau
\]
is available only when the intermediate point \(R_C(a)\) lies in \(X_D\).
For \(a\in X_C\), this means
\[
R_C(a)\in I.
\]
The number of such \(a\) is exactly \(|I|\), since \(R_C\) permutes \(X_C\).

Hence the number of C-to-D alternating two-step starts is at most
\[
\boxed{|I|\le N_\tau.}
\tag{9}
\]

When the switching row is thin, only a thin set of vertices can even begin a genuine alternating reflection/translation chain.

So the earlier sentence

> near equality is a union of long alternating reflection/translation chains

is not justified and should not be used as a successor.

The corrected four-block Sidon control realizes the opposite extreme:
two nearly half-sized reflection-stable pieces with \(I,E\) tiny and no large translation chain.

## 5. Consequence for the centered native variance route

The thin-switching-row residual is therefore not primarily a translation-chain problem.

Its correct structural form is:

> two broad alternate pair-score planes are supported by two almost disjoint, almost reflection-stable score blocks.

Any further saving must use information not visible in the one-dimensional score set \(S=P(A)\), for example:

1. the native potential product \(c=\Delta A\,\Delta B\);
2. the genuine cofactor phase already made lossless by the row-to-phase incidence map;
3. a second physical coordinate that distinguishes the two reflection blocks.

A purely additive argument on \(S\) cannot rule this configuration out: the corrected Sidon control is an abstract sharp model.

## 6. Highest-value successor

On the near-half thin-switch branch, condition on the two reflection blocks \(A,B\) and study the distribution of the **centered native product label**
\[
c=\Delta A\,\Delta B
\]
across matched pairs joining the corresponding physical/code states.

The target is now sharper than generic MPSS:

> prove that two almost reflection-stable score blocks cannot support a power-large centered \(c\)-variance after the original row weights are inserted, unless one obtains the already-proved phase-rich rooted fan with a polynomial cofactor-phase menu.

Equivalently, use the reflection-block structure to force \(c\)-flatness or to enter the C05 row-to-cofactor Bessel mechanism.

No global STATUS.md / HANDOFF.md edit is made.
