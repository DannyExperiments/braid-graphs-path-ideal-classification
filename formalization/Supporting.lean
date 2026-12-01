import Std

namespace Braid

def allowed (sharedLeft sharedRight left right : Bool) : Bool :=
  !((left == sharedLeft) && (right == sharedRight))

theorem localImplication (s x y : Bool) :
    allowed s (!s) x y = (if s then !x || y else !y || x) := by
  cases s <;> cases x <;> cases y <;> decide

theorem flipLeft (s t y : Bool) :
    (allowed s t false y && allowed s t true y) = (y != t) := by
  cases s <;> cases t <;> cases y <;> decide

theorem flipRight (s t x : Bool) :
    (allowed s t x false && allowed s t x true) = (x != s) := by
  cases s <;> cases t <;> cases x <;> decide

#print axioms localImplication
#print axioms flipLeft
#print axioms flipRight

end Braid
