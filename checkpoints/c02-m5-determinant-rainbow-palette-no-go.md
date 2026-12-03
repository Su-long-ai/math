# C02 checkpoint — determinant-rainbow plus quadratic edge transfer does not obstruct an m=5 return-Sidon theta

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED deterministic sharpness/no-go for a palette-only m=5 closure. This is not a physical cubic counterexample. Scalar eighth remains OPEN.

C01 now proves the exact local bridge

\[
(\text{source edge},t,\zeta,\Omega)
\Longrightarrow
\#\{V_2^{\rm edge}\}\le2,
\]

and on the positive monotone branch the second edge voltage is essentially
equivalent to the already-retained exact Type-II determinant \(\Omega\).

A tempting next step is therefore:

> the hard-level theta is globally determinant-rainbow, so perhaps the
> additive arm sums of the determinant-derived second voltages cannot also
> form the return-Sidon family required by the \(m=5\) branch.

This implication is false at the level of the retained deterministic
palette.

For every \(L\) there is an explicit three-edge-arm model with all of the
following properties simultaneously:

1. there are \(L\) arms, each with three edge second-voltage values
   \[
   v_{i,1},v_{i,2},v_{i,3};
   \]
2. every one of the \(3L\) exact determinant colours is distinct;
3. every edge satisfies the **same quadratic two-sheet transfer**
   \[
   \boxed{\Omega_{i,e}=v_{i,e}^2;}
   \]
   hence fixing \(\Omega\) leaves at most two possible edge voltages;
4. the arm sums
   \[
   A_i=v_{i,1}+v_{i,2}+v_{i,3}
   \]
   form a directed-difference Sidon set:
   \[
   A_j-A_i=A_\ell-A_k,\quad i\ne j,\ k\ne\ell
   \Longrightarrow
   (i,j)=(k,\ell);
   \]
5. every integer involved has size \(O(L^3)\).

Thus even the stronger abstract package

\[
\boxed{
\text{global determinant rainbow}
+
\text{universal quadratic }\Omega\leftrightarrow V_2
+
\text{three-edge arms}
}
\]

is perfectly compatible with the \(m=5\) return-Sidon conclusion.

Therefore no contradiction can follow merely from:

- edgewise bounded transfer \(\Omega\mapsto V_2\);
- determinant-rainbow colouring;
- cardinality of the determinant palette;
- or additive uniqueness of the arm-level \(V_2\) returns.

A successful m=5 argument must use a relation **between the three physical
edges of one arm**: common-boundary geometry, the exact B03 turn code,
canonical-lift identities, or the noncommutative Heisenberg composition law.

---

## 1. A polynomial-size directed Sidon arm-sum set

Fix \(L\ge2\) and put
\[
B=2L+1.
\]

For
\[
1\le i\le L
\]
define
\[
\boxed{
A_i=i+B i^2.
}
\tag{1}
\]

We claim that all nonzero directed differences are distinct.

Suppose first
\[
j>i.
\]
Then
\[
A_j-A_i
=(j-i)\bigl(1+B(i+j)\bigr).
\tag{2}
\]

Let
\[
d=j-i,
\qquad
1\le d\le L-1<B.
\]

Reducing (2) modulo \(B\),
\[
A_j-A_i\equiv d\pmod B.
\]
Because
\[
1\le d<B,
\]
the difference determines \(d\) uniquely.

After \(d\) is known,
\[
\frac{(A_j-A_i)/d-1}{B}=i+j
\]
determines the sum \(i+j\), and hence
\[
i=\frac{(i+j)-d}{2},
\qquad
j=\frac{(i+j)+d}{2}.
\]

Therefore positive differences are unique.  Negative directed differences
have the opposite sign, so the full directed statement follows:

\[
\boxed{
A_j-A_i=A_\ell-A_k,\quad i\ne j,\ k\ne\ell
\Longrightarrow
(i,j)=(k,\ell).
}
\tag{3}
\]

Moreover
\[
A_L=L+(2L+1)L^2=O(L^3).
\tag{4}
\]

So \(\{A_i\}\) is an explicit polynomial-height Golomb ruler / directed
Sidon set.

---

## 2. Split each arm sum into three globally distinct edge voltages

Take
\[
M=100L^3.
\]

Define
\[
\boxed{
v_{i,1}=M+i,
}
\tag{5}
\]
\[
\boxed{
v_{i,2}=2M+i,
}
\tag{6}
\]
and
\[
\boxed{
v_{i,3}=A_i-3M-2i.
}
\tag{7}
\]

Then
\[
v_{i,1}+v_{i,2}+v_{i,3}=A_i.
\tag{8}
\]

The first family lies in
\[
[M+1,M+L],
\]
the second in
\[
[2M+1,2M+L].
\]

For the third family,
\[
v_{i,3}
=
-3M+(Bi^2-i).
\]
Because
\[
0<Bi^2-i\le O(L^3)\ll M,
\]
all third-family values are negative and satisfy
\[
|v_{i,3}|\asymp3M.
\]

Hence the three families are pairwise disjoint.

Within the third family,
\[
v_{j,3}-v_{i,3}
=
(A_j-A_i)-2(j-i)
\]
\[
=
(j-i)\bigl(B(i+j)-1\bigr)>0
\qquad(j>i),
\tag{9}
\]
so they are also internally distinct.

Thus all
\[
\boxed{3L}
\]
edge voltages are distinct.

Their absolute values are also distinct:

- first-family absolute values are \(\asymp M\);
- second-family absolute values are \(\asymp2M\);
- third-family absolute values are \(\asymp3M\);
- each family is internally strictly monotone.

---

## 3. Put every edge on one universal quadratic determinant curve

Define
\[
\boxed{
\Omega_{i,e}=v_{i,e}^2.
}
\tag{10}
\]

Because all absolute values \(|v_{i,e}|\) are distinct,
\[
\boxed{
\Omega_{i,e}
\text{ is globally injective on the }3L\text{ edges}.
}
\tag{11}
\]

So the exact determinant palette is fully rainbow.

At the same time, every edge satisfies the same quadratic relation
\[
\boxed{
\Omega=v^2.
}
\tag{12}
\]

Therefore
\[
\boxed{
\#\{v:\Omega=v^2\}\le2
}
\tag{13}
\]
over any characteristic-zero model, exactly matching the bounded two-sheet
shape of the genuine cubic determinant-to-second-voltage transfer.

This is deliberately stronger than merely assigning an arbitrary
deterministic colour map.

---

## 4. The arm-level m=5 return remains Sidon

By construction,
\[
V_2(F_i)
:=
v_{i,1}+v_{i,2}+v_{i,3}
=
A_i.
\tag{14}
\]

Hence for two ordered distinct arms,
\[
\Delta V_2(i,j)
=
V_2(F_j)-V_2(F_i)
=
A_j-A_i.
\tag{15}
\]

Equation (3) gives
\[
\boxed{
\Delta V_2(i,j)=\Delta V_2(k,\ell)
\Longrightarrow
(i,j)=(k,\ell)
}
\tag{16}
\]
for all nontrivial ordered pairs.

Thus the full return-Sidon conclusion is compatible with:

- globally unique determinant colours on every physical-edge slot;
- a universal quadratic two-sheet determinant/second-voltage relation;
- fixed arm length three.

No palette collision is forced.

---

## 5. Height

All edge voltages satisfy
\[
|v_{i,e}|=O(M)=O(L^3).
\]

Therefore
\[
|\Omega_{i,e}|=O(L^6).
\]

So the model has polynomial, not exponential, arithmetic height.

This matters because a counting contradiction based only on the polynomial
height of the exact determinant or second voltage cannot rule it out.

---

## 6. Consequence for the live m=5 route

C01's exact determinant bridge is a real positive input.  It says the
reflection ambiguity of one edge is already encoded in an existing physical
colour.

The present checkpoint says precisely what it **does not** buy by itself:

\[
\boxed{
\text{edgewise determinant-rainbow}
\not\Longrightarrow
\text{arm-level }V_2\text{ collision}.
}
\tag{17}
\]

Even a universal quadratic edge law does not change this.

Therefore the next m=5 theorem has to use at least one cross-edge physical
constraint.  The strongest existing candidates are:

1. the exact B03 turn equations linking consecutive companion pairs;
2. the canonical lift identities, especially the exact symplectic/carry
   relations;
3. the common-boundary graph closure;
4. the Heisenberg group composition law coupling \(V_1,V_2,V_3\).

A theorem which only adds more deterministic one-edge colours cannot close
the branch.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
