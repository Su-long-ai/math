# C08 checkpoint — the synchronized eight-divisor parallelogram has a rigid p/q prime-support grid

**Status: PROVED exact arithmetic refinement of the two-center eight-divisor P0. Scalar eighth remains OPEN at elimination of the two fixed derivative equations.**

Continue the integrated two-center synchronization checkpoint.

There are four genuine strip records with upper exact scores

\[
S+r,\qquad r\in\mathcal R:=\{0,U,V,U+V\},
\]

and lower exact scores

\[
S+r-h.
\]

For each record write its upper/lower depressed pair-sum divisor codes as

\[
D_{r,0}=\sigma_r,
\qquad
D_{r,1}=\tau_r.
\]

They satisfy

\[
D_{r,\epsilon}
\mid
\Lambda(S+r-\epsilon h),
\qquad
\Lambda(T)=A T+B_0,
\quad
A=27a^2.
\tag{1}
\]

On the synchronized CRT strip:

- \(p,q\) are good primes, so \(pq\nmid A\);
- the two fixed p-rows are distinct;
- every record lies on those same two p-rows;
- the four records occupy four distinct q-columns;
- the exact vertical level satisfies
  \[
  q\mid h,\qquad p\nmid h;
  \]
- every horizontal exact translation between strip columns is divisible by p:
  \[
  p\mid U,\qquad p\mid V;
  \]
- the four q-columns are distinct, so
  \[
  q\nmid U,\quad q\nmid V,\quad q\nmid(U-V),\quad q\nmid(U+V).
  \]

These facts imply a rigid \(2\times4\) support rule.

\[
\boxed{
\begin{array}{c|cccc}
 &0&U&V&U+V\\ \hline
\epsilon=0&\sigma_0&\sigma_U&\sigma_V&\sigma_{U+V}\\
\epsilon=1&\tau_0&\tau_U&\tau_V&\tau_{U+V}
\end{array}
}
\tag{2}
\]

### p-support rule

At most one of the two horizontal rows in (2) can contain any p-divisible
divisor code.  If p occurs at all, it is confined to one fixed value of
\(\epsilon\).

### q-support rule

At most one of the four vertical columns in (2) can contain any q-divisible
divisor code.  If q occurs at all, it is confined to one fixed record
\(r\), where it may occur in both \(\sigma_r\) and \(\tau_r\).

Consequently

\[
\boxed{
p\mid \gcd(D_{r,\epsilon},D_{r',\epsilon'})
\Longrightarrow
\epsilon=\epsilon',
}
\tag{3}
\]

and

\[
\boxed{
q\mid \gcd(D_{r,\epsilon},D_{r',\epsilon'})
\Longrightarrow
r=r'.
}
\tag{4}
\]

Moreover, the active p-row and active q-column are each unique when they
exist.

This is stronger than the generic fixed-mask gcd statement: it records
exactly where the two physical CRT primes themselves are permitted to occur.

---

## 1. CRT row/column score congruences

The frozen single-real-pair CRT matrix has one exact pair score \(s_{ij}\)
in each occupied cell \((i,j)\), with

\[
s_{ij}\equiv i\pmod p,
\qquad
s_{ij}\equiv j\pmod q.
\tag{5}
\]

A synchronized strip fixes two distinct p-rows

\[
i\ne i'
\]

and four q-columns \(j_r\), \(r\in\mathcal R\).

For the record in column \(j_r\),

\[
S+r=s_{i,j_r},
\qquad
S+r-h=s_{i',j_r}.
\tag{6}
\]

Therefore

\[
S+r\equiv i\pmod p,
\qquad
S+r-h\equiv i'\pmod p,
\tag{7}
\]

and

\[
S+r\equiv S+r-h\equiv j_r\pmod q.
\tag{8}
\]

Since \(i\ne i'\),

\[
\boxed{p\nmid h.}
\tag{9}
\]

Since the two exact scores share the same q-column,

\[
\boxed{q\mid h.}
\tag{10}
\]

For \(r,r'\in\mathcal R\),

\[
(S+r')-(S+r)=r'-r.
\]

Both upper scores lie in the same p-row, so

\[
\boxed{
p\mid r'-r.
}
\tag{11}
\]

In particular \(p\mid U,V\).

Distinct q-columns give

\[
\boxed{
q\nmid r'-r
\qquad(r\ne r').
}
\tag{12}
\]

This includes \(U,V,U-V,U+V\) because the four columns
\(0,U,V,U+V\) were chosen distinct modulo q.

---

## 2. Unique p-active score row

Because \(p\nmid A\), the congruence

\[
\Lambda(T)\equiv0\pmod p
\]

has exactly one residue solution

\[
T\equiv T_p^*:=-A^{-1}B_0\pmod p.
\tag{13}
\]

All four upper pair scores have residue \(i\) modulo p, and all four lower
pair scores have residue \(i'\).

Since \(i\ne i'\), at most one of these two p-row residues equals \(T_p^*\).

Hence exactly one of the following holds:

1. no \(\Lambda(S+r-\epsilon h)\) is divisible by p;
2. all four upper \(\Lambda(S+r)\) are divisible by p, and none of the
   lower four are;
3. all four lower \(\Lambda(S+r-h)\) are divisible by p, and none of the
   upper four are.

Now if

\[
p\mid D_{r,\epsilon},
\]

equation (1) forces

\[
p\mid \Lambda(S+r-\epsilon h).
\]

Therefore p-divisible divisor codes can occur in at most one horizontal row
of (2).

This proves (3) and the stronger uniqueness statement.

---

## 3. Unique q-active strip column

Likewise, because \(q\nmid A\),

\[
\Lambda(T)\equiv0\pmod q
\]

has exactly one residue solution

\[
T\equiv T_q^*:=-A^{-1}B_0\pmod q.
\tag{14}
\]

For a fixed record \(r\), upper and lower exact scores have the same q
residue by (10):

\[
S+r\equiv S+r-h\equiv j_r\pmod q.
\]

The four \(j_r\) are pairwise distinct.

Hence at most one record column \(r=r_q^*\) can satisfy

\[
q\mid\Lambda(S+r)
\]

(and then also \(q\mid\Lambda(S+r-h)\)).

If

\[
q\mid D_{r,\epsilon},
\]

equation (1) forces that record to be \(r_q^*\).

Therefore q-divisible divisor codes are confined to at most one vertical
column of (2).

This proves (4).

---

## 4. Complementarity of p and q

The two CRT primes see transverse directions in the divisor grid.

- p detects the upper/lower **pair role** \(\epsilon\);
- q detects the strip **record column** \(r\).

Thus a common p-factor is forbidden across upper/lower roles, while a common
q-factor is forbidden across distinct translated records.

Schematically:

\[
\boxed{
p:\ \text{one horizontal row only},
\qquad
q:\ \text{one vertical column only}.
}
\tag{15}
\]

This is the arithmetic form of the original transverse CRT construction.

It is not a new projector and does not assume any randomness of divisor
values.

---

## 5. Immediate contradiction templates

Any factorization of the two fixed derivative equations which forces one of
the following is impossible on the live nonresonant branch:

### p-cross-role collision

\[
p\mid D_{r,0},
\qquad
p\mid D_{r',1}.
\tag{16}
\]

### q-cross-record collision

\[
q\mid D_{r,\epsilon},
\qquad
q\mid D_{r',\epsilon'},
\qquad
r\ne r'.
\tag{17}
\]

More generally, if a derivative resultant forces a common divisor divisible
by p across the two role rows, or divisible by q across two record columns,
that component is empty.

This gives a concrete target for the pending numerator elimination.

---

## 6. Relation to the fixed mask

The integrated eight-divisor checkpoint already gives

\[
\gcd(D_{r,\epsilon},D_{r',\epsilon'})
\mid
A\bigl((r'-r)-(\epsilon'-\epsilon)h\bigr).
\tag{18}
\]

The present theorem specializes (18) to the two actual CRT primes and uses
the exact strip congruences to determine which factors can contain p or q.

For p:

\[
(r'-r)-(\epsilon'-\epsilon)h
\equiv
-(\epsilon'-\epsilon)h
\pmod p.
\]

Since \(p\nmid h\), p can divide this only when \(\epsilon=\epsilon'\).

For q:

\[
(r'-r)-(\epsilon'-\epsilon)h
\equiv
r'-r
\pmod q.
\]

Since the q-columns are distinct, q can divide this only when \(r=r'\).

So (3)--(4) are also the sharp p/q specialization of the general gcd mask.

---

## 7. Updated elimination target

The two-center P0 now contains:

- eight divisor codes with outside-mask pairwise disjoint prime support;
- the stronger p-horizontal / q-vertical support rule (15);
- eight quadratic reconstruction equations;
- two copies of the same fixed one-port derivative equation \(=b\), at
  distinct physical centers.

The next symbolic or resultant calculation should not merely ask whether
the derivative equations have a positive-dimensional component.

It should test whether each candidate factor forces one of the forbidden
prime-support patterns (16) or (17).

A factor that avoids both tests must be retained as a genuine exact carrier
candidate and classified separately.

No global STATUS.md or HANDOFF.md edit is made.
