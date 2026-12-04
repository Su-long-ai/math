# Multi-projection full-valuation Haar gives near-square-root operator scale without prime names

**Branch:** `research/global-secant-code-pricing`  
**Status:** proved all fixed even moments for the complete true projector
integers.  For every fixed (arepsilon>0), a fixed number of the original
global projections gives an auxiliary full-valuation rational-Haar operator
of scale (U^{1/2+arepsilon}).  No selected prime names, prime menu, or
valuation-parity assumption is used.

The unrestricted scalar eighth remains OPEN because this is still an
auxiliary signed upper, not an original positive-source lower.

Let (L=M^{o(1)}). Work on one fixed exact nonzero (t)-roster after the
already-paid branch (d_E=d_F) is removed.  Write
[
z(E)=(d_E,ho_E),qquad ho_E=Q_E/d_E.
]

For a global projector label (lambda), define
[
r_lambda(E)=ho_E+lambda d_E
	ag{1}
]
and the genuine cleared integer
[
oxed{
N_lambda(E,F)
=
Q_Ed_F-Q_Fd_E
+lambda d_Ed_F(d_E-d_F).
}
	ag{2}
]
Exactly,
[
oxed{
N_lambda(E,F)
=
d_Ed_Figl(r_lambda(E)-r_lambda(F)igr).
}
	ag{3}
]

For every fixed (lambda), exact equality
[
r_lambda(E)=r_lambda(F)
]
lies on one exact affine line in the moment plane, hence has rooted physical
degree (L).  Remove those zero-projector edges for the finitely many labels
used below.  They are a previously affordable (LU)-size edge set per
label.

## 1. Independent full-valuation characters on fixed projections

Fix (kge2) and choose
[
J=k+1
]
distinct global integer labels
[
lambda_0,ldots,lambda_k.
]

For each (j), independently choose a full rational circle-Haar character
[
chi_j:mathbb Q^	imes	o S^1
]
by assigning independent uniform unit-circle phases to all rational primes
and an independent sign to (-1), as in
`full-valuation-projector-haar-s4.md`.

Thus for every (qinmathbb Q^	imes),
[
mathbb E_{chi_j}chi_j(q)=1_{q=1}.
	ag{4}
]

Define the physical edge sign
[
oxed{
omega(E,F)
=
prod_{j=0}^{k}
chi_j!left(N_{lambda_j}(E,F)ight).
}
	ag{5}
]

Every prime power in every complete projector integer is retained with its
full valuation.

## 2. Haar survival of a closed (2k)-word gives (k+1) exact product identities

Expand
[
operatorname{tr}(KK^*)^k
]
on the standard alternating closed word
[
E_1F_1, E_2F_1, E_2F_2,ldots,
E_kF_k, E_1F_k,
	ag{6}
]
with (E_{k+1}=E_1).

For one projector label (lambda_j), Haar expectation survives if and
only if
[
prod_{i=1}^k
N_{lambda_j}(E_i,F_i)
=
prod_{i=1}^k
N_{lambda_j}(E_{i+1},F_i)
	ag{7}
]
as an exact signed rational/integer equality.

Using (3), all vertex factors cancel:
[
prod_i d_{E_i}d_{F_i}
=
prod_i d_{E_{i+1}}d_{F_i}.
]
Therefore (7) is equivalent to
[
oxed{
prod_{i=1}^k
igl(
r_{lambda_j}(E_i)-r_{lambda_j}(F_i)
igr)
=
prod_{i=1}^k
igl(
r_{lambda_j}(E_{i+1})-r_{lambda_j}(F_i)
igr).
}
	ag{8}
]

This holds for every (j=0,ldots,k).

## 3. (k+1) fixed projections force a polynomial identity

Put
[
X(E,F)=d_E-d_F,qquad
Y(E,F)=ho_E-ho_F.
]
Then
[
r_lambda(E)-r_lambda(F)
=
Y(E,F)+lambda X(E,F).
	ag{9}
]

Define two degree-at-most-(k) polynomials
[
P_+(lambda)
=
prod_{i=1}^k
igl(
Y(E_i,F_i)+lambda X(E_i,F_i)
igr),
	ag{10}
]
[
P_-(lambda)
=
prod_{i=1}^k
igl(
Y(E_{i+1},F_i)+lambda X(E_{i+1},F_i)
igr).
	ag{11}
]

Equation (8) says
[
P_+(lambda_j)=P_-(lambda_j)
qquad(j=0,ldots,k).
]
The labels are (k+1) distinct points. Hence
[
oxed{
P_+equiv P_-.
}
	ag{12}
]

No finite-field interpolation or height threshold is involved: this is an
exact characteristic-zero polynomial identity.

## 4. The exact secant multisets are identical

On the retained nonvertical graph (X(E,F)
e0). Define the exact moment
secant
[
s(E,F)=rac{Y(E,F)}{X(E,F)}.
	ag{13}
]

Factor (10)--(11):
[
P_+(lambda)
=
left(prod_iX(E_i,F_i)ight)
prod_iigl(lambda+s(E_i,F_i)igr),
	ag{14}
]
and similarly for (P_-).

Equality (12) first gives equality of the leading coefficients, then after
division by them gives equality of the monic degree-(k) polynomials.
Therefore
[
oxed{
left{
s(E_i,F_i):1le ile k
ight}_{m multi}
=
left{
s(E_{i+1},F_i):1le ile k
ight}_{m multi}.
}
	ag{15}
]

Thus every exact secant slope occurring in the full (2k)-edge word appears
equally often in the forward and reverse halves. In particular every slope
class occurring in the word has total multiplicity at least two, so there
are at most
[
k
]
distinct exact slope classes.

This is the complete-projector analogue of the even equality partitions
previously obtained from actual selected prime names.

## 5. Count a surviving closed word

Fix the resulting partition of the (2k) edge positions into exact-slope
classes. Let (ble k) be the number of classes.

Traverse the alternating word (6).

- Choose the initial physical row in at most (U) ways.
- At the first occurrence of each of the (b) slope classes, choose the
  next row crudely in at most (U) ways. This fixes that exact secant.
- At every later occurrence of the same class, the current row and exact
  secant are known. The exact line receiver leaves only (L) possible next
  rows.

Ignoring the final closure condition only enlarges the count. Thus for one
partition pattern
[
#{	ext{surviving words}}
le
L U^{b+1}
le
L U^{k+1}.
	ag{16}
]

There are only (O_k(1)) possible multiplicity/matching patterns, absorbed
into (L). Hence
[
oxed{
#{	ext{full-Haar-surviving }2k	ext{-words}}
le
L U^{k+1}.
}
	ag{17}
]

## 6. Fixed even Schatten moments

Let
[
K_chi(E,F)
=
a_{EF}omega(E,F),
qquad |a_{EF}|le A,
	ag{18}
]
where (a_{EF}) may contain the genuine comparable original row weights
after ordinary dyadic localization and any fixed unit-modulus physical
decoration.

Average the (2k)-th Schatten expansion before taking absolute values.
By (17),
[
oxed{
mathbb E_chi
|K_chi|_{S_{2k}}^{2k}
le
L A^{2k}U^{k+1}.
}
	ag{19}
]

Consequently one choice of the (k+1) full rational Haar characters
satisfies
[
oxed{
|K_chi|_{S_{2k}}
le
L A U^{rac12+rac1{2k}}.
}
	ag{20}
]

Since operator norm is bounded by every Schatten norm, for every fixed
(arepsilon>0) choose fixed
[
k>rac1{2arepsilon}.
]
Then with the fixed (J=k+1) original projection labels,
[
oxed{
|K_chi|_{2	o2}
le
L_arepsilon A U^{1/2+arepsilon}.
}
	ag{21}
]

The number of projections does not grow with (n).

## 7. Why this is stronger than prime-name pricing

The proof never chooses one divisor (q_j) of a projector integer.

It therefore needs none of:

- a short prime menu;
- odd valuation of a selected name;
- equality patterns of chosen divisors;
- CRT reconstruction from prime names;
- a prime-square exceptional branch.

Instead, the **complete physical projector integers themselves** carry the
near-random-matrix even-moment expansion.  Full valuation Haar converts
closed-word survival into exact multiplicative identities; the fixed
projection tuple then interpolates those identities into equality of exact
secant multisets.

So the original global prime/secant code pricing problem has an upper-side
solution which is independent of the prime-name representation of the code.

## 8. Exact guardrails

1. The already-paid (d_E=d_F) branch is removed before defining the exact
   secant.  This theorem does not reprice that diagonal.
2. Edges with (N_{lambda_j}=0) for one of the fixed labels are exact
   projection-line diagonals of rooted degree (L) and are removed
   separately.
3. The (k+1) characters in (5) are independent rational characters. This
   is an auxiliary product character on the fixed projection tuple; no
   claim identifies it with the single native B09 character.
4. The theorem is an operator upper. It does not assert that the original
   positive scalar source has a coherent coefficient in the same
   ((chi_0,ldots,chi_k)) mode.

## 9. Remaining theorem

After (21), neither prime-name entropy nor complete-projector valuation
entropy is a plausible obstruction.

The exact remaining task is still
[
oxed{
	ext{original positive scalar excess}
longrightarrow
	ext{target-strength centered/signed physical source}
}
	ag{22}
]
before positive collapse.

A viable intertwiner may now target the **complete projector tuple**
[
igl(
N_{lambda_0},ldots,N_{lambda_k}
igr)
]
rather than selected prime packets.  This is a cleaner characteristic-zero
object, preserves the original projection order, and has no hidden
valuation-parity loss.

**Main scalar eighth remains OPEN.**
